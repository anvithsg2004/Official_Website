package com.offical_Website_Backend.offical_Website_Backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.retry.annotation.EnableRetry;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
@EnableRetry
public class OfficalWebsiteBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(OfficalWebsiteBackendApplication.class, args);
	}

}
