package ch.supsi.wiremap.controller.core;

import ch.supsi.wiremap.model.kaitai.proxy.EthernetPcap;
import ch.supsi.wiremap.model.report.PcapReport;
import ch.supsi.wiremap.model.storage.Scan;
import ch.supsi.wiremap.service.ReportService;

public class ReportController {

    private final ReportService reportService;

    public ReportController() {
        this.reportService = new ReportService();
    }

    public PcapReport computeReport(EthernetPcap pcap) {
        return reportService.computeReport(pcap);
    }

    public Scan generateScan(PcapReport report) {
        return reportService.generateScan(report);
    }
}
