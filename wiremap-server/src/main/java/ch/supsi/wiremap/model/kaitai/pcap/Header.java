package ch.supsi.wiremap.model.kaitai.pcap;

import ch.supsi.wiremap.model.kaitai.Pcap;
import io.kaitai.struct.ByteBufferKaitaiStream;
import io.kaitai.struct.KaitaiStream;
import io.kaitai.struct.KaitaiStruct;

import java.io.IOException;
import java.util.Arrays;

/**
 * @see <a href="https://wiki.wireshark.org/Development/LibpcapFileFormat#Global_Header">Source</a>
 */
public class Header extends KaitaiStruct {
    public static Header fromFile(String fileName) throws IOException {
        return new Header(new ByteBufferKaitaiStream(fileName));
    }

    public Header(KaitaiStream _io) {
        this(_io, null, null);
    }

    public Header(KaitaiStream _io, Pcap _parent) {
        this(_io, _parent, null);
    }

    public Header(KaitaiStream _io, Pcap _parent, Pcap _root) {
        super(_io);
        this._parent = _parent;
        this._root = _root;
        _read();
    }
    private void _read() {
        this.magicNumber = this._io.readBytes(4);
        if (!(Arrays.equals(magicNumber(), new byte[] { -44, -61, -78, -95 }))) {
            throw new KaitaiStream.ValidationNotEqualError(new byte[] { -44, -61, -78, -95 }, magicNumber(), _io(), "/types/header/seq/0");
        }
        this.versionMajor = this._io.readU2le();
        if (!(versionMajor() == 2)) {
            throw new KaitaiStream.ValidationNotEqualError(2, versionMajor(), _io(), "/types/header/seq/1");
        }
        this.versionMinor = this._io.readU2le();
        this.thiszone = this._io.readS4le();
        this.sigfigs = this._io.readU4le();
        this.snaplen = this._io.readU4le();
        this.network = LinkType.byId(this._io.readU4le());
    }
    private byte[] magicNumber;
    private int versionMajor;
    private int versionMinor;
    private int thiszone;
    private long sigfigs;
    private long snaplen;
    private LinkType network;
    private Pcap _root;
    private Pcap _parent;
    public byte[] magicNumber() { return magicNumber; }
    public int versionMajor() { return versionMajor; }
    public int versionMinor() { return versionMinor; }

    /**
     * Correction time in seconds between UTC and the local
     * timezone of the following packet header timestamps.
     */
    public int thiszone() { return thiszone; }

    /**
     * In theory, the accuracy of time stamps in the capture; in
     * practice, all tools set it to 0.
     */
    public long sigfigs() { return sigfigs; }

    /**
     * The "snapshot length" for the capture (typically 65535 or
     * even more, but might be limited by the user), see: incl_len
     * vs. orig_len.
     */
    public long snaplen() { return snaplen; }

    /**
     * Link-layer header type, specifying the type of headers at
     * the beginning of the packet.
     */
    public LinkType network() { return network; }
    public Pcap _root() { return _root; }
    public Pcap _parent() { return _parent; }
}