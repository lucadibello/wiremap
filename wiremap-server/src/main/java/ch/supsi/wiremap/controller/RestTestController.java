package ch.supsi.wiremap.controller;

import ch.supsi.wiremap.model.kaitai.Pcap;
import ch.supsi.wiremap.model.kaitai.packet.kind.ethernet.Ipv4Payload;
import ch.supsi.wiremap.model.kaitai.packet.kind.ethernet.Ipv6Payload;
import ch.supsi.wiremap.model.kaitai.proxy.EthernetPacket;
import ch.supsi.wiremap.model.kaitai.proxy.EthernetPcap;
import ch.supsi.wiremap.model.report.EasyPacket;
import ch.supsi.wiremap.model.report.PcapReport;
import ch.supsi.wiremap.model.report.core.Ipv4Address;
import ch.supsi.wiremap.model.report.core.Ipv6Address;
import ch.supsi.wiremap.model.report.core.MacAddress;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.util.Objects;

@RestController
public class RestTestController {

    // Get mapping only for authorization testing
    @GetMapping("/pcap")
    public String test() throws IOException {
        // Read pcap file from resources
        EthernetPcap pcap = new EthernetPcap(
            Pcap.fromFile(Objects.requireNonNull(getClass().getClassLoader().getResource("pcap/sample.pcap")).getPath())
        );

        PcapReport report = new PcapReport();

        // Print all packets
        for (EthernetPacket packet : pcap.getPackets()) {

            // Create an EasyPacket instance to simplify the access to the packet data
            final EasyPacket p;
            p = new EasyPacket();

            // Compute mac addresses
            p.setSourceMacAddress(new MacAddress(packet.body().srcMac()));
            p.setDestinationMacAddress(new MacAddress(packet.body().dstMac()));

            // Set ethernet type
            p.setEthernetPacketType(packet.body().etherType());

            // Set transmission time (timestamp in seconds)
            p.setTransmissionTimeSeconds(packet.getPacket().tsSec());

            try {
                // Compute IPv4 - IPv6 addresses
                if (packet.body().rawBody() instanceof final Ipv4Payload ipv4) {
                    p.setSourceIpAddress(new Ipv4Address(ipv4.srcIpAddr()));
                    p.setDestinationIpAddress(new Ipv4Address(ipv4.dstIpAddr()));

                    // Extract information related to the protocol used by the packet
                    p.setProtocol(ipv4.body().protocol());
                } else if (packet.body().rawBody() instanceof final Ipv6Payload ipv6) {
                    p.setSourceIpAddress(new Ipv6Address(ipv6.srcIpv6Addr()));
                    p.setDestinationIpAddress(new Ipv6Address(ipv6.dstIpv6Addr()));

                    // Extract information related to the protocol used by the packet
                    p.setProtocol(ipv6.nextHeader().protocol());
                } else {
                    // set invalid flag to packet
                    p.invalidatePacket();
                }
            } catch (IllegalArgumentException ex) {
                // set invalid flag to packet
                p.invalidatePacket();
            }

            // Add packet to the list
            report.addPacket(p);
        }

        report.getHosts().forEach(h -> {
            System.out.println("Host: " + h.getIpAddress() + " - " + h.getPackets().size() + " packets");
            h.getPackets().forEach(p -> System.out.println("  " + p.getProtocol().getName() + " - " + p.getSourceIpAddress() + " -> " + p.getDestinationIpAddress()));
        });
        System.out.println("Total hosts: " + report.getHosts().size());
        return "OK";
    }
}
