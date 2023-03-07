package ch.supsi.wiremap.model.kaitai.packet;

import ch.supsi.wiremap.model.kaitai.Pcap;
import ch.supsi.wiremap.model.kaitai.packet.body.BasePacket;
import ch.supsi.wiremap.model.kaitai.packet.body.EthernetFrame;
import ch.supsi.wiremap.model.kaitai.packet.body.ppi.PacketPpi;
import ch.supsi.wiremap.model.kaitai.packet.body.UnknownFrame;
import ch.supsi.wiremap.model.kaitai.pcap.LinkType;
import io.kaitai.struct.ByteBufferKaitaiStream;
import io.kaitai.struct.KaitaiStream;
import io.kaitai.struct.KaitaiStruct;

import java.io.IOException;
/**
* @see <a href="https://wiki.wireshark.org/Development/LibpcapFileFormat#Record_.28Packet.29_Header">Source</a>
*/
public class Packet extends KaitaiStruct {
    public static Packet fromFile(String fileName) throws IOException {
        return new Packet(new ByteBufferKaitaiStream(fileName));
    }

    public Packet(KaitaiStream _io) {
        this(_io, null, null);
    }

    public Packet(KaitaiStream _io, Pcap _parent) {
        this(_io, _parent, null);
    }

    public Packet(KaitaiStream _io, Pcap _parent, Pcap _root) {
        super(_io);
        this._parent = _parent;
        this._root = _root;
        _read();
    }
    private void _read() {
        this.tsSec = this._io.readU4le();
        this.tsUsec = this._io.readU4le();
        this.inclLen = this._io.readU4le();
        this.origLen = this._io.readU4le();
        {
            LinkType on = _root().hdr().network();
            if (on != null) {
                switch (_root().hdr().network()) {
                    case PPI: {
                        this._raw_body = this._io.readBytes(inclLen());
                        KaitaiStream _io__raw_body = new ByteBufferKaitaiStream(_raw_body);
                        this.body = new PacketPpi(_io__raw_body);
                        break;
                    }
                    case ETHERNET: {
                        this._raw_body = this._io.readBytes(inclLen());
                        KaitaiStream _io__raw_body = new ByteBufferKaitaiStream(_raw_body);
                        this.body = new EthernetFrame(_io__raw_body);
                        break;
                    }
                    default: {
                        this.body = new UnknownFrame(this._io.readBytes(inclLen()));
                        break;
                    }
                }
            } else {
                this.body = new UnknownFrame(this._io.readBytes(inclLen()));
            }
        }
    }
    private long tsSec;
    private long tsUsec;
    private long inclLen;
    private long origLen;
    private BasePacket body;
    private final Pcap _root;
    private final Pcap _parent;
    private byte[] _raw_body;
    public long tsSec() { return tsSec; }
    public long tsUsec() { return tsUsec; }

    /**
     * Number of bytes of packet data actually captured and saved in the file.
     */
    public long inclLen() { return inclLen; }

    /**
     * Length of the packet as it appeared on the network when it was captured.
     */
    public long origLen() { return origLen; }

    /**
     * @see <a href="https://wiki.wireshark.org/Development/LibpcapFileFormat#Packet_Data">Source</a>
     */
    public BasePacket body() { return body; }
    public Pcap _root() { return _root; }
    public Pcap _parent() { return _parent; }
    public byte[] _raw_body() { return _raw_body; }
}
