package ch.supsi.wiremap.model.report.core;

public class Ipv6Address extends IpAddress {

    public Ipv6Address(byte[] address) {
        super(address);
        // Ensure that address is a valid IPv6 address
        if (address.length != 16) {
            throw new IllegalArgumentException("Invalid IPv6 address");
        }
    }

    @Override
    String toIpAddressString(byte[] address) {
        // Extract the IP address from the byte array (extract first 16 bytes) and convert it to a string
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 16; i++) {
            sb.append(String.format("%02X%s", address[i] & 0xFF, (i < 15) ? ":" : ""));
        }
        return sb.toString();
    }

    @Override
    public String toString() {
        return "Ipv6Address(address=" + this.getAddressString() + ")";
    }
}
