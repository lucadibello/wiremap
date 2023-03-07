package ch.supsi.wiremap.model.kaitai.packet.body;

public class UnknownFrame implements BasePacket {
    private byte[] data;

    public UnknownFrame(byte[] data) {
        this.data = data;
    }

    public byte[] getData() {
        return data;
    }
}
