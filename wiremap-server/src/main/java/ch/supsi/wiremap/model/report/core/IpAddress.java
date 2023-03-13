package ch.supsi.wiremap.model.report.core;

public abstract class IpAddress {
    private final byte[] address;
    private final String addressString;

    public IpAddress(byte[] address) {
        this.address = address;
        this.addressString = toIpAddressString(address);
    }

    abstract String toIpAddressString(byte[] address);

    public String getAddressString() {
        return addressString;
    }

    public byte[] getAddress() {
        return address;
    }
}
