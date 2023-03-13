package ch.supsi.wiremap.model.report;

import ch.supsi.wiremap.model.report.core.Host;

import java.util.HashMap;
import java.util.LinkedList;
import java.util.List;

public class PcapReport {
    private final HashMap<String, Host> hosts = new HashMap<>();
    private final List<EasyPacket> invalidPackets = new LinkedList<>();

    public List<Host> getHosts() {
        return new LinkedList<>(hosts.values());
    }

    public List<EasyPacket> getInvalidPackets() {
        return invalidPackets;
    }

    public void addPacket(EasyPacket packet) {
        // check if packet is marked as invalid
        if (packet.isInvalid()) {
            invalidPackets.add(packet);
            return;
        }

        // Otherwise, search for the host with the same IP address (source ip)
        // If not found, create a new host and add it to the list
        // Then add the packet to the host
        Host host = hosts.get(packet.getSourceIpAddress().getAddressString());
        if (host == null) {
            host = new Host(packet.getSourceIpAddress());
            hosts.put(packet.getSourceIpAddress().getAddressString(), host);
        }
        // register packet
        host.addPacket(packet);
    }
}
