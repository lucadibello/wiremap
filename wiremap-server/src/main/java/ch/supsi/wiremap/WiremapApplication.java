package ch.supsi.wiremap;

import ch.supsi.wiremap.controller.core.PcapController;
import ch.supsi.wiremap.controller.core.ReportController;
import ch.supsi.wiremap.driver.TimescaleDriver;
import ch.supsi.wiremap.service.TimescaleService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.core.env.Environment;
import org.springframework.web.client.RestTemplate;

import java.util.Objects;

@SpringBootApplication
public class WiremapApplication {

	public static void main(String[] args) {
		SpringApplication.run(WiremapApplication.class, args);
	}


	// Execute this method on startup
	@Bean
	public CommandLineRunner createHyperTable(TimescaleService service) {
		return (args) -> {
			// print driver information
			service.printDriverInfo();
			// Create packet hypertable if it doesn't exist
			service.createPacketHypertable();
		};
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

	@Bean
	public TimescaleService timescaleService() {
		return new TimescaleService();
	}

	@Bean
	public TimescaleDriver timescaleDriver(Environment env) {
		return new TimescaleDriver(
			Objects.requireNonNull(env.getProperty("spring.jpa.timescale.url")),
			Objects.requireNonNull(env.getProperty("spring.jpa.timescale.username")),
			Objects.requireNonNull(env.getProperty("spring.jpa.timescale.password"))
		);
	}
}
