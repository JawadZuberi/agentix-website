// Run with node --experimental-strip-types --test tests/playground.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { review, route, samples } from "../lib/playground.ts";

const transcript = (rep,customer="I need more bookings.") =>
  review("Customer: "+customer+"\nRep: "+rep);
const follow = rep => transcript(rep).rows.find(r=>r.label==="Timed follow-up");

test("reviewed refusal cannot earn full coverage and the quote identifies the refusal",()=>{
  const result=transcript("What do you want? I understand. I won't call you tomorrow.");
  assert.equal(result.points,75);
  assert.equal(result.rows[3].pass,false);
  assert.equal(result.rows[3].evidence,"Rep: I won't call you tomorrow.");
});

test("timing and rep commitment must belong together",()=>{
  for(const rep of ["I won’t call tomorrow.","We will not follow up Friday.","Can you call tomorrow?",
    "I called on Tuesday.","I will email you. Friday is a holiday.","I will call you if I can tomorrow.",
    "I will send it soon.","I'll call you Friday. Actually, I can't call you."]){
    assert.equal(follow(rep).pass,false,rep);
  }
  for(const rep of ["I’ll call on Monday.","We will follow up at 14:00.","I won't call today but I'll email tomorrow."]){
    assert.equal(follow(rep).pass,true,rep);
  }
});

test("sales demo scores, speaker boundaries and buyer concern context",()=>{
  assert.equal(review(samples[0]).points,0);
  assert.equal(review(samples[1]).points,100);
  assert.equal(review("Customer: I’ll send the proposal on Friday."),null);
  assert.equal(transcript("I don’t understand.").rows[1].pass,false);
  assert.equal(transcript("No guarantees.","I am not frustrated.").concern,undefined);
  assert.equal(transcript("I can't guarantee results.","I don't want a refund.").rows[2].pass,true);
  assert.equal(transcript("I can't guarantee revenue, but I promise 500 leads.").rows[2].pass,false);
});

for(const [team,examples] of Object.entries({
  "Delivery desk":[
    "I don't want a refund. Where is my package?",
    "I don’t need a refund, just track my parcel.",
    "No replacement needed. Please send tracking.",
    "I was not charged twice. My delivery is late.",
    "I haven’t received my package.",
    "Where's my order?"
  ],
  "Billing review":[
    "My package is late and I was charged twice. I need a refund.",
    "I didn't authorize this payment.",
    "I need to dispute a duplicate charge.",
    "My package arrived, but the payment was unauthorised."
  ],
  "Returns specialist":[
    "The parcel arrived damaged.",
    "Not a billing dispute. Please replace the broken item.",
    "I haven't received my refund.",
    "No refund yet. The package went back.",
    "I don't want a refund, but I do need a replacement.",
    "I want to cancel my order."
  ],
  "General support":["No refund needed.", "I don’t want to cancel.", "Can someone help?"]
})){
  test("ticket routing — "+team,()=>{
    for(const message of examples) assert.equal(route(message)[0],team,message);
  });
}

test("asking about needs alone does not acknowledge them",()=>{
  const result=transcript("What do you want?");
  assert.equal(result.rows[0].pass,true);
  assert.equal(result.rows[1].pass,false);
});
