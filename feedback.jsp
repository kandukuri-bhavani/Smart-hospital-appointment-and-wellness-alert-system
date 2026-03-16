<%@ page import="java.sql.*" %>

<%
String name=request.getParameter("fbName");
String email=request.getParameter("fbEmail");
String message=request.getParameter("fbMessage");

try{

Class.forName("com.mysql.cj.jdbc.Driver");

Connection con=DriverManager.getConnection(
"jdbc:mysql://localhost:3306/anvikhospital",
"root",
"password");

PreparedStatement ps=con.prepareStatement(
"INSERT INTO feedback(name,email,message) VALUES(?,?,?)");

ps.setString(1,name);
ps.setString(2,email);
ps.setString(3,message);

ps.executeUpdate();

out.println("Feedback Submitted Successfully");

}catch(Exception e){
out.println(e);
}
%>