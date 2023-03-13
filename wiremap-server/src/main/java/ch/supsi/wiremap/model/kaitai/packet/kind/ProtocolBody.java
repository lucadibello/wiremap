package ch.supsi.wiremap.model.kaitai.packet.kind;

import ch.supsi.wiremap.model.kaitai.packet.kind.ethernet.Ipv4Payload;
import ch.supsi.wiremap.model.kaitai.packet.kind.ethernet.Ipv6Payload;
import ch.supsi.wiremap.model.kaitai.packet.kind.ethernet.core.ProtocolEnum;
import ch.supsi.wiremap.model.kaitai.packet.kind.ethernet.protocol.IcmpPacket;
import ch.supsi.wiremap.model.kaitai.packet.kind.ethernet.protocol.TcpSegment;
import ch.supsi.wiremap.model.kaitai.packet.kind.ethernet.protocol.UdpDatagram;
import io.kaitai.struct.ByteBufferKaitaiStream;
import io.kaitai.struct.KaitaiStruct;
import io.kaitai.struct.KaitaiStream;
import java.io.IOException;


/**
 * Protocol body represents particular payload on transport level (OSI
 * layer 4).
 * Typically, this payload in encapsulated into network level (OSI layer
 * 3) packet, which includes "protocol number" field that would be used
 * to decide what's inside the payload and how to parse it. Thanks to
 * IANA's standardization effort, multiple network level use the same
 * IDs for these payloads named "protocol numbers".
 * This is effectively a "router" type: it expects to get protocol
 * number as a parameter, and then invokes relevant type parser based
 * on that parameter.
 * @see <a href="https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml">Source</a>
 */
public class ProtocolBody extends KaitaiStruct {


    public ProtocolBody(KaitaiStream _io, int protocolNum) {
        this(_io, null, null, protocolNum);
    }

    public ProtocolBody(KaitaiStream _io, KaitaiStruct _parent, int protocolNum) {
        this(_io, _parent, null, protocolNum);
    }

    public ProtocolBody(KaitaiStream _io, KaitaiStruct _parent, ProtocolBody _root, int protocolNum) {
        super(_io);
        this._parent = _parent;
        this._root = _root == null ? this : _root;
        this.protocolNum = protocolNum;
        _read();
    }
    private void _read() {
        {
            ProtocolEnum on = protocol();
            if (on != null) {
                switch (protocol()) {
                    case IPV6_NONXT: {
                        this.body = new NoNextHeader(this._io, this, _root);
                        break;
                    }
                    case IPV4: {
                        this.body = new Ipv4Payload(this._io);
                        break;
                    }
                    case UDP: {
                        this.body = new UdpDatagram(this._io);
                        break;
                    }
                    case ICMP: {
                        this.body = new IcmpPacket(this._io);
                        break;
                    }
                    case HOPOPT: {
                        this.body = new OptionHopByHop(this._io, this, _root);
                        break;
                    }
                    case IPV6: {
                        this.body = new Ipv6Payload(this._io);
                        break;
                    }
                    case TCP: {
                        this.body = new TcpSegment(this._io);
                        break;
                    }
                }
            }
        }
    }

    /**
     * Dummy type for IPv6 "no next header" type, which signifies end of headers chain.
     */
    public static class NoNextHeader extends KaitaiStruct {
        public static NoNextHeader fromFile(String fileName) throws IOException {
            return new NoNextHeader(new ByteBufferKaitaiStream(fileName));
        }

        public NoNextHeader(KaitaiStream _io) {
            this(_io, null, null);
        }

        public NoNextHeader(KaitaiStream _io, ProtocolBody _parent) {
            this(_io, _parent, null);
        }

        public NoNextHeader(KaitaiStream _io, ProtocolBody _parent, ProtocolBody _root) {
            super(_io);
            this._parent = _parent;
            this._root = _root;
            _read();
        }
        private void _read() {
        }
        private final ProtocolBody _root;
        private final ProtocolBody _parent;
        public ProtocolBody _root() { return _root; }
        public ProtocolBody _parent() { return _parent; }
    }
    public static class OptionHopByHop extends KaitaiStruct {
        public static OptionHopByHop fromFile(String fileName) throws IOException {
            return new OptionHopByHop(new ByteBufferKaitaiStream(fileName));
        }

        public OptionHopByHop(KaitaiStream _io) {
            this(_io, null, null);
        }

        public OptionHopByHop(KaitaiStream _io, ProtocolBody _parent) {
            this(_io, _parent, null);
        }

        public OptionHopByHop(KaitaiStream _io, ProtocolBody _parent, ProtocolBody _root) {
            super(_io);
            this._parent = _parent;
            this._root = _root;
            _read();
        }
        private void _read() {
            this.nextHeaderType = this._io.readU1();
            this.hdrExtLen = this._io.readU1();
            this.body = this._io.readBytes((hdrExtLen() - 1));
            this.nextHeader = new ProtocolBody(this._io, nextHeaderType());
        }
        private int nextHeaderType;
        private int hdrExtLen;
        private byte[] body;
        private ProtocolBody nextHeader;
        private ProtocolBody _root;
        private ProtocolBody _parent;
        public int nextHeaderType() { return nextHeaderType; }
        public int hdrExtLen() { return hdrExtLen; }
        public byte[] body() { return body; }
        public ProtocolBody nextHeader() { return nextHeader; }
        public ProtocolBody _root() { return _root; }
        public ProtocolBody _parent() { return _parent; }
    }
    private ProtocolEnum protocol;
    public ProtocolEnum protocol() {
        if (this.protocol != null)
            return this.protocol;
        this.protocol = ProtocolEnum.byId(protocolNum());
        return this.protocol;
    }
    private KaitaiStruct body;
    private int protocolNum;
    private ProtocolBody _root;
    private KaitaiStruct _parent;
    public KaitaiStruct body() { return body; }

    /**
     * Protocol number as an integer.
     */
    public int protocolNum() { return protocolNum; }
    public ProtocolBody _root() { return _root; }
    public KaitaiStruct _parent() { return _parent; }
}
