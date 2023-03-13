package ch.supsi.wiremap.model.report.core;

public class MacAddress {
    private final byte[] address;
    private final String addressString;

    public MacAddress(byte[] address) {
        this.address = address;
        this.addressString = toMacAddressString(address);
    }

    public byte[] getAddress() {
        return address;
    }

    public String getAddressString() {
        return addressString;
    }

    private String toMacAddressString(byte[] address) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < address.length; i++) {
            sb.append(String.format("%02X%s", address[i], (i < address.length - 1) ? ":" : ""));
        }
        return sb.toString();
    }

    @Override
    public String toString() {
        return "MacAddress(address=" + this.getAddressString() + ")";
    }
}
