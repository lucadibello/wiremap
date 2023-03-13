package ch.supsi.wiremap.model.report.core;

public class Ipv4Address extends IpAddress {

    public Ipv4Address(byte[] address) {
        super(address);

        // Ensure that address is a valid IPv4 address
        if (address.length != 4) {
            throw new IllegalArgumentException("Invalid IPv4 address");
        }
    }

    @Override
    String toIpAddressString(byte[] address) {
        // Extract the IP address from the byte array (extract first 4 bytes) and convert it to a string
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 4; i++) {
            sb.append(String.format("%d%s", address[i] & 0xFF, (i < 3) ? "." : ""));
        }
        return sb.toString();
    }

    @Override
    public String toString() {
        return "Ipv4Address(address=" + this.getAddressString() + ")";
    }
}
