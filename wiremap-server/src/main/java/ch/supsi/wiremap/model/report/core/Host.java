package ch.supsi.wiremap.model.report.core;

import ch.supsi.wiremap.model.report.EasyPacket;

import java.util.LinkedList;
import java.util.List;

public class Host {
    private final IpAddress ipAddress;
    private final List<EasyPacket> packets = new LinkedList<>();

    public Host(IpAddress ipAddress) {
        this.ipAddress = ipAddress;
    }

    public IpAddress getIpAddress() {
        return ipAddress;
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
        if (!(obj instanceof Host other)) {
            return false;
        }
        return this.ipAddress.equals(other.ipAddress);
    }
}
