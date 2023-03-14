package ch.supsi.wiremap.repository;

import ch.supsi.wiremap.model.kaitai.packet.kind.ethernet.Ipv4Payload;
import ch.supsi.wiremap.model.kaitai.packet.kind.ethernet.Ipv6Payload;
import ch.supsi.wiremap.model.kaitai.proxy.EthernetPacket;
import ch.supsi.wiremap.model.kaitai.proxy.EthernetPcap;
import ch.supsi.wiremap.model.report.EasyPacket;
import ch.supsi.wiremap.model.report.PcapReport;
import ch.supsi.wiremap.model.report.core.Ipv4Address;
import ch.supsi.wiremap.model.report.core.Ipv6Address;
import ch.supsi.wiremap.model.report.core.MacAddress;
import ch.supsi.wiremap.model.storage.Host;
import ch.supsi.wiremap.model.storage.Scan;

import java.util.ArrayList;
import java.util.List;

public class PcapReportRepository {
    public PcapReport computeReport(EthernetPcap pcap) {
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

            // Decode the packet body type and extract the information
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
        return report;
    }

    public Scan generateScan(PcapReport report) {
        Scan scan = new Scan();

        // Set scan start and end time
        scan.setStartedAt(report.getStartTime());
        scan.setFinishedAt(report.getEndTime());

        // Convert each NetworkHost to a Host DAO instance
        /*
        List<Host> hosts = report.getHosts().stream().map(host -> {
            // Create Host DAO instance
            final Host hostDao = new Host();
            // Set the host mac address + ip address
            hostDao.setMacAddress(host.getMacAddress().getAddressString());
            hostDao.setIpAddress(host.getIpAddress().getAddressString());
            hostDao.setTotalPackets(host.getPackets().size());
            return hostDao;
        }).toList();
         */
        List<Host> hosts = new ArrayList<>();
        for (var host : report.getHosts()) {
            // Create Host DAO instance
            final Host hostDao = new Host();
            // Set the host mac address + ip address
            hostDao.setMacAddress(host.getMacAddress().getAddressString());
            hostDao.setIpAddress(host.getIpAddress().getAddressString());
            hostDao.setTotalPackets(host.getPackets().size());
            hostDao.setScan(scan);
            hosts.add(hostDao);
        }

        // Set the hosts list
        scan.setHosts(hosts);

        // Return scan
        return scan;
    }
}
