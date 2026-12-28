import { DnsLookupCard } from "./DnsLookupCard";
import { HttpLatencyCard } from "./HttpLatencyCard";
import { PortProbeCard } from "./PortProbeCard";
import { SslInspectorCard } from "./SslInspectorCard";
import { SubnetCalcCard } from "./SubnetCalcCard";

export function NetworkOverview() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <DnsLookupCard />
      <SslInspectorCard />
      <HttpLatencyCard />
      <PortProbeCard />
      <SubnetCalcCard />
    </div>
  );
}
