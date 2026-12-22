import { Icon } from "@/components/Icon";
import type { services } from "@/lib/content";
import "./service-art.css";

export function ServiceArt({service}:{service:(typeof services)[number]}){
  return <div aria-hidden="true" className="service-art">
    <div className="service-stack">
      <i/><i/><i><Icon name={service.icon} width={36} height={36}/></i>
    </div>
  </div>;
}
