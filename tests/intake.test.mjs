import assert from "node:assert/strict";
import test from "node:test";
import { checkJsonRequest, httpsEndpoint, overLimit, readBoundedJson } from "../lib/intake.ts";

function request(headers) {
  return new Request("https://example.org/api/contact", {method:"POST", headers});
}

test("only JSON same-origin browser posts pass the intent check", () => {
  const headers={"content-type":"application/json; charset=utf-8"};
  assert.equal(checkJsonRequest(request(headers)), null);
  assert.equal(checkJsonRequest(request({...headers,"sec-fetch-site":"same-origin"})), null);
  assert.equal(checkJsonRequest(request({...headers,"sec-fetch-site":"cross-site"})).status, 403);
  assert.equal(checkJsonRequest(request({"content-type":"text/plain"})).status, 415);
});

test("JSON decoding preserves UTF-8 split between chunks", async () => {
  const bytes=new TextEncoder().encode(JSON.stringify({text:"✓"}));
  const response=new Response(new ReadableStream({
    start(controller) {
      for(const byte of bytes) controller.enqueue(new Uint8Array([byte]));
      controller.close();
    }
  }));
  assert.deepEqual(await readBoundedJson(response,bytes.byteLength),{ok:true,value:{text:"✓"}});
});

test("over-limit streams are cancelled regardless of declared size", async () => {
  for (const size of [null,"1","15"]) {
    let cancelled=false;
    const source = new Response(new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode('{"long":'));
        controller.enqueue(new TextEncoder().encode('"value"}'));
      },
      cancel(){cancelled=true;}
    }), { headers:size ? {"content-length":size} : {} });
    assert.deepEqual(await readBoundedJson(source,10), {ok:false,status:413});
    assert.ok(cancelled);
  }
});

test("malformed, empty and invalidly encoded JSON produce client errors", async () => {
  for(const input of [null,"{",new Uint8Array([34,255,34])]){
    assert.deepEqual(await readBoundedJson(new Response(input),256),{ok:false,status:400});
  }
});

test("provider URLs must use HTTPS without embedded credentials", () => {
  assert.equal(httpsEndpoint("https://example.org/endpoint"),"https://example.org/endpoint");
  for (const input of [undefined,"invalid","http://example.org","https://user:password@example.org"]) {
    assert.equal(httpsEndpoint(input),null);
  }
});

test("request limits are separate for each API", () => {
  const req=request({});
  assert.equal(overLimit(req,"model",1),false);
  assert.equal(overLimit(req,"model",1),true);
  assert.equal(overLimit(req,"contact",1),false);
});
