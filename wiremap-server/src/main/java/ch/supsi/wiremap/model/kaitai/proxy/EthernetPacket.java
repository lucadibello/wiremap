package ch.supsi.wiremap.model.kaitai.proxy;

import ch.supsi.wiremap.model.kaitai.packet.Packet;
import ch.supsi.wiremap.model.kaitai.packet.body.EthernetFrame;

public class EthernetPacket {
    private final Packet packet;
    private final EthernetFrame body;

    public EthernetPacket(Packet packet) {
        this.packet = packet;
        this.body = (EthernetFrame) packet.body();
    }

    public Packet getPacket() {
        return packet;
    }

    public EthernetFrame body() {
        return body;
    }

    public String toString() {
        return "EthernetPacket(packet=" + this.getPacket() + ", body=" + this.body() + ")";
    }
}
