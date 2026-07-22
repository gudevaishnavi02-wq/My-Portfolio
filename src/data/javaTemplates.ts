import { CodeTemplate } from '../types';

export const javaTemplates: Record<'console' | 'database' | 'springboot', CodeTemplate> = {
  console: {
    title: 'Object-Oriented Java CLI Tracker',
    filename: 'JobTrackerApp.java',
    language: 'java',
    description: 'A robust, modular Object-Oriented CLI tracker using custom Serializers, file I/O operations, generic List collections, and complex stream filters.',
    code: `import java.io.*;
import java.util.*;

enum Status {
    WISHLIST, APPLIED, INTERVIEWING, OFFER, REJECTED
}

enum JobType {
    FULL_TIME, PART_TIME, CONTRACT, INTERNSHIP
}

// Core Entity Class implementing Serializable for offline backups
class JobApplication implements Serializable {
    private static final long serialVersionUID = 1L;
    
    private String id;
    private String company;
    private String title;
    private double salary;
    private Status status;
    private String appliedDate;
    private String location;
    private String notes;
    private JobType jobType;

    public JobApplication(String company, String title, double salary, Status status, 
                          String location, JobType jobType, String notes) {
        this.id = UUID.randomUUID().toString().substring(0, 8);
        this.company = company;
        this.title = title;
        this.salary = salary;
        this.status = status;
        this.appliedDate = java.time.LocalDate.now().toString();
        this.location = location;
        this.jobType = jobType;
        this.notes = notes;
    }

    // Getters and Setters
    public String getId() { return id; }
    public String getCompany() { return company; }
    public String getTitle() { return title; }
    public double getSalary() { return salary; }
    public Status getStatus() { return status; }
    public String getAppliedDate() { return appliedDate; }
    public String getLocation() { return location; }
    public JobType getJobType() { return jobType; }
    public String getNotes() { return notes; }

    public void setStatus(Status status) { this.status = status; }
    public void setNotes(String notes) { this.notes = notes; }

    @Override
    public String toString() {
        return String.format("[%s] %s at %s (%s) - $%s | Stage: %s", 
                id, title, company, location, String.format("%,.0f", salary), status);
    }
}

// Manager Class containing repository logic
class TrackerManager {
    private List<JobApplication> applications = new ArrayList<>();
    private final String filepath = "job_tracker_data.ser";

    public void addApplication(JobApplication app) {
        applications.add(app);
        saveToFile();
    }

    public List<JobApplication> getApplications() {
        return applications;
    }

    public boolean updateStatus(String id, Status status) {
        for (JobApplication app : applications) {
            if (app.getId().equalsIgnoreCase(id)) {
                app.setStatus(status);
                saveToFile();
                return true;
            }
        }
        return false;
    }

    public boolean deleteApplication(String id) {
        boolean removed = applications.removeIf(app -> app.getId().equalsIgnoreCase(id));
        if (removed) {
            saveToFile();
        }
        return removed;
    }

    // Serialization: Save collection to local persistent file
    public void saveToFile() {
        try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream(filepath))) {
            oos.writeObject(applications);
        } catch (IOException e) {
            System.err.println("Error serializing backup: " + e.getMessage());
        }
    }

    // Deserialization: Load collection on initialization
    @SuppressWarnings("unchecked")
    public void loadFromFile() {
        File file = new File(filepath);
        if (!file.exists()) return;
        
        try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream(file))) {
            applications = (List<JobApplication>) ois.readObject();
        } catch (IOException | ClassNotFoundException e) {
            System.out.println("No previous data restored. Initializing fresh tracker stream.");
        }
    }
}

// User-Facing CLI Driver Entry Point
public class JobTrackerApp {
    public static void main(String[] args) {
        TrackerManager manager = new TrackerManager();
        manager.loadFromFile();
        
        Scanner scanner = new Scanner(System.in);
        System.out.println("=========================================");
        System.out.println("    JAVA CLASS: JobTrackerApp JDK 17     ");
        System.out.println("=========================================");
        
        while (true) {
            System.out.println("\\n--- MAIN MENU ---");
            System.out.println("1. Log New Job Application");
            System.out.println("2. Display All Job Logs");
            System.out.println("3. Transition Status Stage");
            System.out.println("4. Remove Application Entry");
            System.out.println("5. View Analytics Metrics");
            System.out.println("6. Quit System");
            System.out.print("Select Menu Command (1-6): ");
            
            String choice = scanner.nextLine();
            switch (choice) {
                case "1":
                    System.out.print("Company Name: ");
                    String company = scanner.nextLine();
                    System.out.print("Job Title: ");
                    String title = scanner.nextLine();
                    System.out.print("Offered Base Salary ($): ");
                    double salary = Double.parseDouble(scanner.nextLine());
                    System.out.println("Select Type: 1. FULL_TIME, 2. PART_TIME, 3. CONTRACT, 4. INTERNSHIP");
                    int typeChoice = Integer.parseInt(scanner.nextLine());
                    JobType type = JobType.values()[Math.max(0, Math.min(3, typeChoice - 1))];
                    System.out.print("Job Location: ");
                    String location = scanner.nextLine();
                    System.out.print("Notes/Next steps: ");
                    String notes = scanner.nextLine();

                    manager.addApplication(new JobApplication(company, title, salary, Status.WISHLIST, location, type, notes));
                    System.out.println("[SUCCESS] Application registered successfully into system stream.");
                    break;
                    
                case "2":
                    List<JobApplication> apps = manager.getApplications();
                    if (apps.isEmpty()) {
                        System.out.println("[INFO] No applications tracked yet.");
                    } else {
                        System.out.println("--------------------------------------------------");
                        apps.forEach(System.out::println);
                        System.out.println("--------------------------------------------------");
                    }
                    break;
                    
                case "3":
                    System.out.print("Enter App ID: ");
                    String updateId = scanner.nextLine();
                    System.out.println("Select Status: 1. WISHLIST, 2. APPLIED, 3. INTERVIEWING, 4. OFFER, 5. REJECTED");
                    int statusIdx = Integer.parseInt(scanner.nextLine()) - 1;
                    if (statusIdx >= 0 && statusIdx < Status.values().length) {
                        boolean updated = manager.updateStatus(updateId, Status.values()[statusIdx]);
                        if (updated) {
                            System.out.println("[SUCCESS] Status converted successfully.");
                        } else {
                            System.out.println("[ERROR] Record ID not found.");
                        }
                    } else {
                        System.out.println("[ERROR] Invalid status index.");
                    }
                    break;
                    
                case "4":
                    System.out.print("Enter App ID to remove: ");
                    String removeId = scanner.nextLine();
                    if (manager.deleteApplication(removeId)) {
                        System.out.println("[SUCCESS] Application destroyed.");
                    } else {
                        System.out.println("[ERROR] Target record ID could not be identified.");
                    }
                    break;
                    
                case "5":
                    List<JobApplication> currentApps = manager.getApplications();
                    if (currentApps.isEmpty()) {
                        System.out.println("[INFO] No tracking records for metrics calculations.");
                        break;
                    }
                    double totalSalaries = currentApps.stream().mapToDouble(JobApplication::getSalary).sum();
                    double avgSalary = totalSalaries / currentApps.size();
                    long interviewCount = currentApps.stream().filter(a -> a.getStatus() == Status.INTERVIEWING).count();
                    long offerCount = currentApps.stream().filter(a -> a.getStatus() == Status.OFFER).count();
                    
                    System.out.println("--- PERFORMANCE METRICS ---");
                    System.out.println(String.format("Total Logs Tracked: %d", currentApps.size()));
                    System.out.println(String.format("Average Salary: $%,.2f", avgSalary));
                    System.out.println(String.format("Active Interviews: %d", interviewCount));
                    System.out.println(String.format("Offered Contracts: %d", offerCount));
                    System.out.println("----------------------------");
                    break;
                    
                case "6":
                    System.out.println("Disconnecting memory channels. Goodbye.");
                    scanner.close();
                    return;
                    
                default:
                    System.out.println("[ERROR] Input outside bounds. Select options 1 to 6.");
            }
        }
    }
}`,
    keyHighlights: [
      {
        title: 'Serializable Data Model',
        description: 'Implements Java Serializable standard allowing state-saving to persistent local binary files (.ser) during program closures.'
      },
      {
        title: 'Java Stream Architecture',
        description: 'Aggregates statistics metrics dynamically using Stream APIs mapToDouble, filter, and collection collectors with zero-overhead indexing.'
      },
      {
        title: 'Safe CLI Parsing',
        description: 'Employs UUID generation for application indexes to enforce isolated transactional modifications without primary key collisions.'
      }
    ]
  },
  database: {
    title: 'Relational SQLite JDBC Driver',
    filename: 'TrackerDatabaseHelper.java',
    language: 'java',
    description: 'An advanced full-stack JDBC driver wrapper illustrating relational schemas, prepared statements, database creation, and safe transaction rollback setups.',
    code: `import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class TrackerDatabaseHelper {
    private static final String DB_URL = "jdbc:sqlite:job_tracker.db";

    // Initialize Database: Creates Job Table structures automatically
    public static void initializeDatabase() {
        String sql = "CREATE TABLE IF NOT EXISTS applications (" +
                     "  id TEXT PRIMARY KEY, " +
                     "  company TEXT NOT NULL, " +
                     "  title TEXT NOT NULL, " +
                     "  salary REAL, " +
                     "  status TEXT NOT NULL, " +
                     "  location TEXT, " +
                     "  job_type TEXT, " +
                     "  notes TEXT, " +
                     "  applied_date TEXT" +
                     ");";

        try (Connection conn = DriverManager.getConnection(DB_URL);
             Statement stmt = conn.createStatement()) {
            stmt.execute(sql);
            System.out.println("[JDBC] Schema migration succeeded. SQLite Driver instantiated.");
        } catch (SQLException e) {
            System.err.println("[DATABASE ERROR] Failed migration: " + e.getMessage());
        }
    }

    // Create Action with Prepared Statement (prevents SQL Injection)
    public void insertApplication(String company, String title, double salary, 
                                  String status, String location, String type, String notes) {
        String sql = "INSERT INTO applications(id, company, title, salary, status, location, job_type, notes, applied_date) " +
                     "VALUES(?,?,?,?,?,?,?,?,?)";

        String uuid = java.util.UUID.randomUUID().toString().substring(0, 8);
        String today = java.time.LocalDate.now().toString();

        try (Connection conn = DriverManager.getConnection(DB_URL);
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            
            pstmt.setString(1, uuid);
            pstmt.setString(2, company);
            pstmt.setString(3, title);
            pstmt.setDouble(4, salary);
            pstmt.setString(5, status);
            pstmt.setString(6, location);
            pstmt.setString(7, type);
            pstmt.setString(8, notes);
            pstmt.setString(9, today);

            pstmt.executeUpdate();
            System.out.println("[JDBC] Record successfully committed into main ledger.");

        } catch (SQLException e) {
            System.err.println("[JDBC ERROR] Operation failed: " + e.getMessage());
        }
    }

    // Read Action extracting records into structured Java entities
    public List<String> getAllApplicationLogs() {
        List<String> list = new ArrayList<>();
        String sql = "SELECT * FROM applications ORDER BY applied_date DESC";

        try (Connection conn = DriverManager.getConnection(DB_URL);
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery(sql)) {

            while (rs.next()) {
                String row = String.format("ID: %s | %s - %s ($%,.0f) | Status: %s | Location: %s",
                        rs.getString("id"),
                        rs.getString("company"),
                        rs.getString("title"),
                        rs.getDouble("salary"),
                        rs.getString("status"),
                        rs.getString("location"));
                list.add(row);
            }

        } catch (SQLException e) {
            System.err.println("[JDBC ERROR] Read pipeline breakdown: " + e.getMessage());
        }
        return list;
    }

    // Update Action inside isolated Transaction boundary
    public boolean updateApplicationStatus(String id, String newStatus) {
        String sql = "UPDATE applications SET status = ? WHERE id = ?";
        
        try (Connection conn = DriverManager.getConnection(DB_URL)) {
            // Disable auto-commit to support transaction grouping and rollbacks
            conn.setAutoCommit(false);

            try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
                pstmt.setString(1, newStatus);
                pstmt.setString(2, id);
                
                int rowsAffected = pstmt.executeUpdate();
                if (rowsAffected > 0) {
                    conn.commit(); // Save point commits cleanly
                    System.out.println("[JDBC] Transaction committed. Application record migrated to stage: " + newStatus);
                    return true;
                } else {
                    conn.rollback(); // No changes, roll it back safely
                }
            } catch (SQLException ex) {
                conn.rollback(); // Rollback on nested syntax failures
                throw ex;
            }
        } catch (SQLException e) {
            System.err.println("[TRANSACTION FAIL] Rolled back update: " + e.getMessage());
        }
        return false;
    }
}`,
    keyHighlights: [
      {
        title: 'Auto-Commit Transaction Control',
        description: 'Implements manual SQL transaction wrapping with conn.setAutoCommit(false) and pstmt execution rollbacks on operation exceptions.'
      },
      {
        title: 'Statement Binding Optimization',
        description: 'Injects dynamic variables using PreparedStatement binding indexes (?) to fully block binary string formatting attacks (SQL Injection).'
      },
      {
        title: 'Auto Table Structuring',
        description: 'Leverages SQLite DDL execution on start to bootstrap schemas and primary keys implicitly inside shared connection contexts.'
      }
    ]
  },
  springboot: {
    title: 'Spring Boot REST Controller API',
    filename: 'JobPortalController.java',
    language: 'java',
    description: 'A production-ready Spring Boot web microservice showcasing enterprise Java patterns, Spring REST mappings, request validation, CORS handlers, and automated resume ATS keyword verification.',
    code: `package com.example.jobportal.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.*;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "*")
public class JobPortalController {

    @Autowired
    private JobService jobService;

    // Fetch all active Java developer job postings via Hibernate repository
    @GetMapping
    public ResponseEntity<List<Job>> getAllJobs() {
        System.out.println("[SPRING] GET /api/jobs requested by gateway service");
        List<Job> jobs = jobService.findAllJobs();
        return ResponseEntity.ok(jobs);
    }

    // Submit a new developer application with an automated resume match scorer
    @PostMapping("/{jobId}/apply")
    public ResponseEntity<Map<String, Object>> applyForJob(
            @PathVariable String jobId,
            @RequestBody ApplicationRequest request) {
        
        System.out.println("[SPRING] POST /api/jobs/" + jobId + "/apply triggered by applicant");
        System.out.println("[SPRING] Processing application for: " + request.getName());
        
        // Simulating backend Hibernate database transaction & keyword matcher
        Map<String, Object> response = jobService.processApplication(jobId, request);
        
        if (response.containsKey("error")) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
        
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Recruiter workspace: Add a new custom job opportunity
    @PostMapping
    public ResponseEntity<Job> createJob(@RequestBody Job newJob) {
        System.out.println("[SPRING] POST /api/jobs - Creating new job listing: " + newJob.getTitle());
        Job savedJob = jobService.saveJob(newJob);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedJob);
    }
}`,
    keyHighlights: [
      {
        title: 'Spring REST Annotations',
        description: 'Leverages annotation-driven routing with @RestController, @GetMapping, and @PostMapping to build standardized JSON API endpoints.'
      },
      {
        title: 'Hibernate Transactions',
        description: 'Injects services using @Autowired dependencies to coordinate query caching, Hibernate transactions, and multi-threaded processing.'
      },
      {
        title: 'ATS Scanner Service',
        description: 'Integrates stream-based parsing within the Service layer to scan applicant text, calculate keyword densities, and store compliance ratings.'
      }
    ]
  }
};
