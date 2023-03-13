package ch.supsi.wiremap.model.report.core;

import ch.supsi.wiremap.model.report.EasyPacket;
import ch.supsi.wiremap.model.storage.Scan;

import java.util.LinkedList;
import java.util.List;

public class NetworkHost {

    private IpAddress ipAddress;

    private MacAddress macAddress;

    private Scan scan;

    private List<EasyPacket> packets = new LinkedList<>();

    public NetworkHost() {
    }

    public NetworkHost(MacAddress macAddress, IpAddress ipAddress) {
        this.macAddress = macAddress;
        this.ipAddress = ipAddress;
    }

    public List<EasyPacket> getPackets() {
        return packets;
    }

    public void addPacket(EasyPacket packet) {
        packets.add(packet);
    }

    @Override
    public boolean equals(Object obj) {
        if (obj == null) {
            return false;
        }
        if (obj == this) {
            return true;
        }
        if (!(obj instanceof NetworkHost other)) {
            return false;
        }
        return this.ipAddress.equals(other.ipAddress);
    }

    public IpAddress getIpAddress() {
        return ipAddress;
    }

    public void setIpAddress(IpAddress ipAddress) {
        this.ipAddress = ipAddress;
    }

    public MacAddress getMacAddress() {
        return macAddress;
    }

    public void setMacAddress(MacAddress macAddress) {
        this.macAddress = macAddress;
    }

    public Scan getScan() {
        return scan;
    }

    public void setScan(Scan scan) {
        this.scan = scan;
    }

    public void setPackets(List<EasyPacket> packets) {
        this.packets = packets;
    }
}
