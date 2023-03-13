package ch.supsi.wiremap;

import ch.supsi.wiremap.controller.core.PcapController;
import ch.supsi.wiremap.controller.core.ReportController;
import ch.supsi.wiremap.service.PcapService;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.web.client.RestTemplate;

import java.util.Objects;

@SpringBootApplication
public class WiremapApplication {

	public static void main(String[] args) {
		SpringApplication.run(WiremapApplication.class, args);
	}

	@Bean
	public RestTemplate restTemplate() {
		return new RestTemplate();
	}

	@Bean
	public PcapController pcapService() {
		return new PcapController();
	}

	@Bean
	public ReportController reportController() {
		return new ReportController();
	}
}
