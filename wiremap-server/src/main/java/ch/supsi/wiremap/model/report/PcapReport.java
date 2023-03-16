package ch.supsi.wiremap.model.report;

import ch.supsi.wiremap.model.report.core.NetworkHost;

import java.util.Date;
import java.util.HashMap;
import java.util.LinkedList;
import java.util.List;

public class PcapReport {

    private Date startTime;

    private Date endTime;

    private final String filename;

    private final HashMap<String, NetworkHost> networkHosts = new HashMap<>();
    private final List<EasyPacket> invalidPackets = new LinkedList<>();

    public PcapReport(String filename) {
        this.filename = filename;
    }

    public List<NetworkHost> getNetworkHosts() {
        return new LinkedList<>(networkHosts.values());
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
        NetworkHost networkHost = networkHosts.get(packet.getSourceIpAddress().getAddressString());
        if (networkHost == null) {
            networkHost = new NetworkHost(packet.getSourceMacAddress(), packet.getSourceIpAddress());
            networkHosts.put(packet.getSourceIpAddress().getAddressString(), networkHost);
        }
        // register packet
        networkHost.addPacket(packet);
    }

    public Date getStartTime() {
        return startTime;
    }

    public void setStartTime(Date startTime) {
        this.startTime = startTime;
    }

    public Date getEndTime() {
        return endTime;
    }

    public void setEndTime(Date endTime) {
        this.endTime = endTime;
    }

    public String getFilename() {
        return filename;
    }
}
