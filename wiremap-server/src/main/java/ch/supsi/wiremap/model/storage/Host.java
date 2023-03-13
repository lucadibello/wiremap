package ch.supsi.wiremap.model.storage;

import jakarta.persistence.*;

@Entity(name = "Host")
public class Host {

    @Id
    @GeneratedValue
    private int id;

    @Column(name = "ip_address")
    private String ipAddress;

    @Column(name = "mac_address")
    private String macAddress;


    @Column(name = "total_packets")
    private long totalPackets;

    @ManyToOne
    @JoinColumn(name = "scan_id")
    private Scan scan;

    public Host() {
    }

    public String getIpAddress() {
        return ipAddress;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public void setIpAddress(String ipAddress) {
        this.ipAddress = ipAddress;
    }

    public String getMacAddress() {
        return macAddress;
    }

    public void setMacAddress(String macAddress) {
        this.macAddress = macAddress;
    }

    public Scan getScan() {
        return scan;
    }

    public void setScan(Scan scan) {
        this.scan = scan;
    }

    public long getTotalPackets() {
        return totalPackets;
    }

    public void setTotalPackets(long totalPackets) {
        this.totalPackets = totalPackets;
    }
}
