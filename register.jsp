<%@ page import="java.sql.*" %>

<%
String name = request.getParameter("name");
String age = request.getParameter("age");
String gender = request.getParameter("gender");
String contact = request.getParameter("contact");
String address = request.getParameter("address");
String history = request.getParameter("history");

out.println("Name received: " + name + "<br>");

try{

Class.forName("com.mysql.cj.jdbc.Driver");

Connection con = DriverManager.getConnection(
"jdbc:mysql://localhost:3306/anvikhospital",
"root",
"password");

PreparedStatement ps = con.prepareStatement(
"INSERT INTO patients(name,age,gender,contact,address,history) VALUES(?,?,?,?,?,?)");

ps.setString(1,name);
ps.setInt(2,Integer.parseInt(age));
ps.setString(3,gender);
ps.setString(4,contact);
ps.setString(5,address);
ps.setString(6,history);

int rows = ps.executeUpdate();

out.println("Rows inserted = " + rows);

}catch(Exception e){
out.println("Error: " + e);
}
%>