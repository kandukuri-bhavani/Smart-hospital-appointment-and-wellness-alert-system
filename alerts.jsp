<%@ page import="java.sql.*" %>

<%
String patient=request.getParameter("alertPatient");
String type=request.getParameter("alertType");
String severity=request.getParameter("severity");
String notes=request.getParameter("notes");

try{

Class.forName("com.mysql.cj.jdbc.Driver");

Connection con=DriverManager.getConnection(
"jdbc:mysql://localhost:3306/anvikhospital",
"root",
"password");

PreparedStatement ps=con.prepareStatement(
"INSERT INTO alerts(patient_name,alert_type,severity,notes) VALUES(?,?,?,?)");

ps.setString(1,patient);
ps.setString(2,type);
ps.setString(3,severity);
ps.setString(4,notes);

ps.executeUpdate();

out.println("Alert Created Successfully");

}catch(Exception e){
out.println(e);
}
%>