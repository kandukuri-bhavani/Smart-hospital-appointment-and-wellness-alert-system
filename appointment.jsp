<%@ page import="java.sql.*" %>

<%
String patientName=request.getParameter("patientName");
String doctorName=request.getParameter("doctorName");
String date=request.getParameter("date");
String time=request.getParameter("time");
String status=request.getParameter("status");

try{

Class.forName("com.mysql.cj.jdbc.Driver");

Connection con=DriverManager.getConnection(
"jdbc:mysql://localhost:3306/anvikhospital",
"root",
"password");

PreparedStatement ps=con.prepareStatement(
"INSERT INTO appointments(patient_name,doctor_name,appointment_date,appointment_time,status) VALUES(?,?,?,?,?)");

ps.setString(1,patientName);
ps.setString(2,doctorName);
ps.setString(3,date);
ps.setString(4,time);
ps.setString(5,status);

ps.executeUpdate();

out.println("Appointment Booked Successfully");

}catch(Exception e){
out.println(e);
}
%>