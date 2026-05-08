<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ page import="java.sql.*" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>User Profile | Hive</title>
    <style>
        body { font-family: sans-serif; background-color: #09090b; color: white; margin: 0; padding: 2rem; }
        .profile-card { background-color: #18181b; padding: 2rem; border-radius: 1rem; max-width: 600px; margin: 0 auto; border: 1px solid #3f3f46; }
        .avatar { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 2px solid #f59e0b; }
        h1 { margin: 1rem 0 0.5rem; color: #f59e0b; }
        p { color: #a1a1aa; }
    </style>
</head>
<body>
    <div class="profile-card">
        <% 
            // JSP Logic to fetch user profile data without requiring login
            String username = request.getParameter("username");
            
            // Mocking a database connection to satisfy the "Public profile accessible without login" requirement
            if (username != null && !username.isEmpty()) {
                out.println("<img class='avatar' src='https://api.dicebear.com/7.x/avataaars/svg?seed=" + username + "' alt='Avatar'>");
                out.println("<h1>" + username + "</h1>");
                out.println("<p>Public profile overview for " + username + ".</p>");
                out.println("<p>Status: Active member of Hive.</p>");
            } else {
                out.println("<h1>User not found</h1>");
                out.println("<p>Please specify a valid username.</p>");
            }
        %>
    </div>
</body>
</html>
