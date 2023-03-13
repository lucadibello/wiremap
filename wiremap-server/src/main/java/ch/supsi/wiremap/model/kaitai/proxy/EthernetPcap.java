package ch.supsi.wiremap.model.kaitai.proxy;

import ch.supsi.wiremap.model.kaitai.Pcap;
import ch.supsi.wiremap.model.kaitai.packet.body.EthernetFrame;

import java.util.ArrayList;
import java.util.List;

public class EthernetPcap {
    private Pcap pcap;

    private final List<EthernetPacket> packets = new ArrayList<>();

    public EthernetPcap(Pcap pcap) {
        this.pcap = pcap;

        // Extract only Ethernet frames
        for (ch.supsi.wiremap.model.kaitai.packet.Packet packet : pcap.packets()) {
            if (packet.body() instanceof EthernetFrame) {
                packets.add(new EthernetPacket(packet));
            }
        }
    }

    public List<EthernetPacket> getPackets() {
        return packets;
    }

    public Pcap getPcap() {
        return pcap;
    }

    public void setPcap(Pcap pcap) {
        this.pcap = pcap;
    }

    public String toString() {
        return "EthernetPcap(pcap=" + this.getPcap() + ")";
    }
}
