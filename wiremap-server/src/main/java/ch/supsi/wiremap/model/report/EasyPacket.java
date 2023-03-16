package ch.supsi.wiremap.model.report;

import ch.supsi.wiremap.model.kaitai.packet.body.EthernetFrame;
import ch.supsi.wiremap.model.kaitai.packet.kind.ethernet.core.ProtocolEnum;
import ch.supsi.wiremap.model.report.core.IpAddress;
import ch.supsi.wiremap.model.report.core.MacAddress;

public class EasyPacket {

    private boolean isInvalid = false;

    private long transmissionTimestampMicroseconds;
    private MacAddress sourceMacAddress;
    private MacAddress destinationMacAddress;

    private IpAddress sourceIpAddress;
    private IpAddress destinationIpAddress;

    private EthernetFrame.EtherTypeEnum ethernetPacketType;

    private ProtocolEnum protocol;

    public EasyPacket() {
    }

    public MacAddress getSourceMacAddress() {
        return sourceMacAddress;
    }

    public void setSourceMacAddress(MacAddress sourceMacAddress) {
        this.sourceMacAddress = sourceMacAddress;
    }

    public MacAddress getDestinationMacAddress() {
        return destinationMacAddress;
    }

    public void setDestinationMacAddress(MacAddress destinationMacAddress) {
        this.destinationMacAddress = destinationMacAddress;
    }

    public IpAddress getSourceIpAddress() {
        return sourceIpAddress;
    }

    public void setSourceIpAddress(IpAddress sourceIpAddress) {
        this.sourceIpAddress = sourceIpAddress;
    }

    public IpAddress getDestinationIpAddress() {
        return destinationIpAddress;
    }

    public void setDestinationIpAddress(IpAddress destinationIpAddress) {
        this.destinationIpAddress = destinationIpAddress;
    }

    public void invalidatePacket() {
        sourceIpAddress = null;
        destinationIpAddress = null;
        isInvalid = true;
    }

    public boolean isInvalid() {
        return isInvalid;
    }

    public void setInvalid(boolean invalid) {
        isInvalid = invalid;
    }

    public EthernetFrame.EtherTypeEnum getEthernetPacketType() {
        return ethernetPacketType;
    }

    public void setEthernetPacketType(EthernetFrame.EtherTypeEnum ethernetPacketType) {
        this.ethernetPacketType = ethernetPacketType;
    }

    public ProtocolEnum getProtocol() {
        return protocol;
    }

    public void setProtocol(ProtocolEnum protocol) {
        if (protocol == null) {
            protocol = ProtocolEnum.UNKNOWN;
        }
        this.protocol = protocol;
    }

    public long getTransmissionTimestampMicroseconds() {
        return transmissionTimestampMicroseconds;
    }

    public void setTransmissionTimestampMicroseconds(long transmissionTimeSeconds) {
        this.transmissionTimestampMicroseconds = transmissionTimeSeconds;
    }
}
