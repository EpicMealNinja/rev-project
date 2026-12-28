package com.revature.planetarium.integrationtest.api;

import io.restassured.RestAssured;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

public class LogoutApiTest {
    private static String logout;

    @BeforeAll
    public static void setup(){
        RestAssured.baseURI = "http://localhost:8080";
        logout = "/logout";
    }

    @Test
    public void happyPathLogout(){
        given()
                .when()
                .post(logout)
                .then()
                .statusCode(401)
                .body(equalTo("Logged out"));
    }
}
