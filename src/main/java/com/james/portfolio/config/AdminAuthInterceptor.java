package com.james.portfolio.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

/**
 * Lightweight admin gate for the /api/admin/** routes.
 * A shared secret key is set in application.properties and sent by the
 * frontend as the "X-Admin-Key" header. This is intentionally simple
 * for a portfolio project — swap in Spring Security + JWT if this ever
 * needs to be production-grade.
 */
@Component
public class AdminAuthInterceptor implements HandlerInterceptor {

    @Value("${portfolio.admin.key}")
    private String adminKey;

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        String provided = request.getHeader("X-Admin-Key");
        if (provided == null || !provided.equals(adminKey)) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write("{\"error\":\"Unauthorized\"}");
            return false;
        }
        return true;
    }
}
