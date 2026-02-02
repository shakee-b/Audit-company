-- Audit Company Database Schema and Seed Data
-- Run this file in your MySQL client to set up the database

CREATE DATABASE IF NOT EXISTS audit_company;
USE audit_company;

-- Drop existing tables if they exist
DROP TABLE IF EXISTS contact_inquiries;
DROP TABLE IF EXISTS testimonials;
DROP TABLE IF EXISTS clients;
DROP TABLE IF EXISTS services;
DROP TABLE IF EXISTS blogs;
DROP TABLE IF EXISTS about_content;
DROP TABLE IF EXISTS admins;

-- Admins table
CREATE TABLE admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Blogs table
CREATE TABLE blogs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    content TEXT NOT NULL,
    excerpt VARCHAR(500),
    image_url VARCHAR(500),
    published TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Services table
CREATE TABLE services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    icon VARCHAR(50) DEFAULT 'file',
    display_order INT DEFAULT 0,
    active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Clients table
CREATE TABLE clients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    logo_url VARCHAR(500),
    website VARCHAR(500),
    display_order INT DEFAULT 0,
    active TINYINT(1) DEFAULT 1
);

-- Testimonials table
CREATE TABLE testimonials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    content TEXT NOT NULL,
    rating INT DEFAULT 5,
    image_url VARCHAR(500),
    active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact inquiries table
CREATE TABLE contact_inquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    company VARCHAR(255),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- About content table
CREATE TABLE about_content (
    id INT AUTO_INCREMENT PRIMARY KEY,
    section_key VARCHAR(50) NOT NULL UNIQUE,
    title VARCHAR(255),
    content TEXT,
    image_url VARCHAR(500)
);

-- =============================================
-- SEED DATA
-- =============================================

-- Admin user (password: admin123)
-- To generate a new hash, run: node -e "console.log(require('bcryptjs').hashSync('your_password', 10))"
INSERT INTO admins (username, password_hash) VALUES 
('admin', 'Admin1234');

-- Services
INSERT INTO services (title, description, icon, display_order, active) VALUES 
('Financial Audit', 'Comprehensive examination of financial statements to ensure accuracy, compliance with accounting standards, and fair presentation of financial position.', 'shield', 1, 1),
('Tax Advisory', 'Strategic tax planning and compliance services to optimize tax positions while ensuring full regulatory compliance.', 'calculator', 2, 1),
('Internal Audit', 'Independent assessment of internal controls, risk management, and governance processes to improve operational efficiency.', 'file', 3, 1),
('Compliance Review', 'Thorough review of regulatory compliance to identify gaps and ensure adherence to industry standards and legal requirements.', 'scale', 4, 1),
('Risk Assessment', 'Identification and evaluation of business risks with recommendations for mitigation strategies and control improvements.', 'trending', 5, 1),
('Forensic Accounting', 'Investigation of financial discrepancies, fraud detection, and litigation support services.', 'users', 6, 1);

-- Clients
INSERT INTO clients (name, logo_url, website, display_order, active) VALUES 
('Ceylon Tea Holdings', NULL, 'https://ceylontea.lk', 1, 1),
('Lanka Manufacturing Ltd', NULL, 'https://lankamanufacturing.lk', 2, 1),
('Colombo Healthcare Group', NULL, 'https://colombohealthcare.lk', 3, 1),
('Island Financial Services', NULL, 'https://islandfinancial.lk', 4, 1),
('Kandy Retail Corp', NULL, 'https://kandyretail.lk', 5, 1),
('Galle Logistics Ltd', NULL, 'https://gallelogistics.lk', 6, 1),
('Jaffna Energy Partners', NULL, 'https://jaffnaenergy.lk', 7, 1),
('Negombo Real Estate', NULL, 'https://negomborealestate.lk', 8, 1);

-- Testimonials
INSERT INTO testimonials (client_name, company, content, rating, active) VALUES 
('Kasun Perera', 'Ceylon Tea Exports', 'Audit Solutions has been instrumental in maintaining our financial integrity. Their thorough approach and attention to detail have helped us identify areas for improvement and strengthen our internal controls.', 5, 1),
('Nimali Fernando', 'Lanka Manufacturing Ltd', 'The professionalism and expertise of the Audit Solutions team is unmatched. They delivered comprehensive audit reports on time and provided valuable insights that helped us streamline our operations.', 5, 1),
('Ruwan Jayawardena', 'Colombo Healthcare Group', 'Working with Audit Solutions has been a game-changer for our organization. Their understanding of healthcare regulations and commitment to excellence makes them our trusted audit partner.', 5, 1),
('Dilini Wickramasinghe', 'Island Financial Services', 'Audit Solutions combines technical expertise with practical business sense. Their recommendations have not only ensured compliance but also improved our overall financial performance.', 5, 1),
('Ashan Bandara', 'Kandy Retail Corp', 'We have been working with Audit Solutions for over five years. Their consistent quality of service and proactive communication sets them apart from other audit firms.', 5, 1),
('Chathurika Silva', 'Galle Logistics Ltd', 'The Audit Solutions team took the time to understand our complex supply chain operations. Their audit insights have been invaluable in optimizing our financial processes.', 5, 1);

-- Blogs
INSERT INTO blogs (title, slug, content, excerpt, image_url, published, created_at) VALUES 
('Understanding the New Accounting Standards for 2026', 'understanding-new-accounting-standards-2026', 
'The accounting landscape continues to evolve with new standards and regulations that businesses must adapt to. In this comprehensive guide, we explore the key changes coming into effect in 2026 and how they may impact your organization.

Key Changes to Watch:

Revenue Recognition Updates
The latest amendments to revenue recognition standards bring additional clarity to contract modifications and variable consideration. Companies should review their current practices to ensure alignment with these updated requirements.

Lease Accounting Refinements
Following the major overhaul of lease accounting standards, the Financial Accounting Standards Board has issued additional guidance to address practical implementation challenges. These refinements particularly affect companies with complex lease portfolios.

Disclosure Requirements
Enhanced disclosure requirements aim to provide stakeholders with more transparent information about significant accounting policies and judgments. Organizations should prepare for increased documentation and reporting obligations.

What This Means for Your Business:

Management teams should work closely with their audit and accounting advisors to assess the impact of these changes. Early preparation will help ensure a smooth transition and minimize disruption to financial reporting processes.

We recommend conducting a gap analysis to identify areas where current practices may need adjustment. This proactive approach allows sufficient time for system updates, process changes, and staff training.', 
'A comprehensive guide to the key accounting standard changes for 2026 and their impact on financial reporting.', 
NULL, 1, '2026-01-15 10:00:00'),

('Best Practices for Internal Control Management', 'best-practices-internal-control-management', 
'Effective internal controls are the foundation of reliable financial reporting and operational efficiency. This article outlines best practices that organizations can implement to strengthen their control environment.

The Importance of Internal Controls

Internal controls serve multiple purposes beyond compliance. They protect assets, ensure accurate financial records, promote operational efficiency, and support achievement of organizational objectives.

Key Elements of Effective Controls:

Control Environment
The tone at the top sets the foundation for effective internal controls. Leadership must demonstrate commitment to integrity and ethical values, establishing clear expectations for the entire organization.

Risk Assessment
Regular assessment of risks to achieving business objectives allows organizations to design and implement appropriate controls. This process should be dynamic, adapting to changing business conditions and emerging threats.

Control Activities
Well-designed control activities address identified risks through policies and procedures. These may include authorizations, verifications, reconciliations, and segregation of duties.

Information and Communication
Effective controls require timely access to relevant information and clear communication channels. Organizations should establish processes to capture, process, and report information that supports internal control objectives.

Monitoring Activities
Ongoing and periodic evaluations help ensure controls continue to operate effectively. Deficiencies should be communicated to appropriate parties for timely remediation.

Implementation Recommendations

Start by documenting existing controls and identifying gaps. Prioritize improvements based on risk assessment, and establish clear ownership and accountability for control activities.', 
'Learn the essential elements of effective internal control systems and how to implement them in your organization.', 
NULL, 1, '2026-02-20 09:30:00'),

('Navigating Tax Compliance in a Changing Regulatory Environment', 'navigating-tax-compliance-changing-regulatory', 
'Tax compliance has become increasingly complex as governments worldwide implement new regulations and reporting requirements. Organizations must stay informed and adapt their compliance strategies accordingly.

Current Regulatory Landscape

The tax environment is characterized by increased scrutiny, enhanced reporting requirements, and international cooperation among tax authorities. Key trends include:

Digital Reporting Requirements
Many jurisdictions are implementing real-time or near-real-time digital reporting requirements for tax data. Organizations should assess their systems capabilities and plan for necessary upgrades.

Transfer Pricing Scrutiny
Multinational enterprises face heightened attention to transfer pricing practices. Documentation requirements have expanded, and tax authorities are increasingly sophisticated in their analysis.

Environmental and Social Taxes
New taxes related to environmental impact and social objectives are emerging. Companies should monitor developments in their operating jurisdictions and assess potential implications.

Compliance Strategies

Develop a comprehensive tax compliance calendar that tracks all filing deadlines and requirements. Implement robust processes for data collection and verification to ensure accuracy.

Maintain thorough documentation of tax positions and decisions. This documentation serves as valuable support in the event of audits or inquiries.

Consider technology solutions to automate compliance processes where possible. Automation reduces error risk and frees resources for more strategic activities.', 
'Strategies for maintaining tax compliance amid evolving regulations and increasing scrutiny from tax authorities.', 
NULL, 1, '2026-03-10 14:00:00'),

('The Role of Technology in Modern Audit Practices', 'role-technology-modern-audit-practices', 
'Technology is transforming how audits are conducted, enabling more comprehensive analysis and improved efficiency. This article explores key technological advances and their impact on audit practices.

Data Analytics in Auditing

Advanced data analytics tools allow auditors to analyze entire populations of transactions rather than relying solely on sampling. This approach can identify anomalies and patterns that traditional methods might miss.

Visualization tools help auditors communicate findings more effectively, making complex financial data accessible to stakeholders at all levels.

Automation and Artificial Intelligence

Routine audit tasks are increasingly automated, allowing audit professionals to focus on areas requiring professional judgment. AI-powered tools can process large volumes of documents and extract relevant information efficiently.

Machine learning algorithms can identify unusual transactions or patterns that warrant further investigation, enhancing the effectiveness of audit procedures.

Cloud-Based Collaboration

Cloud technologies facilitate seamless collaboration between audit teams and clients. Real-time access to financial data and documents improves efficiency and enables more timely completion of audit engagements.

Considerations for Implementation

While technology offers significant benefits, organizations should carefully plan implementation. Training is essential to ensure audit teams can effectively use new tools and interpret results appropriately.

Data security and privacy considerations must be addressed when implementing cloud-based solutions or handling sensitive financial information.', 
'Exploring how data analytics, AI, and automation are transforming audit methodologies and improving efficiency.', 
NULL, 1, '2026-04-05 11:00:00');

-- About Content
INSERT INTO about_content (section_key, title, content, image_url) VALUES 
('main', 'About Audit Solutions', 'Audit Solutions has been providing trusted audit and assurance services for over 15 years. Our team of certified professionals brings expertise across diverse industries, helping businesses navigate complex financial landscapes with confidence. We combine technical excellence with a client-focused approach, delivering insights that drive business value.', NULL),
('mission', 'Our Mission', 'To provide exceptional audit and assurance services that empower businesses to make informed financial decisions, maintain regulatory compliance, and build stakeholder confidence. We are committed to delivering value through integrity, expertise, and personalized service.', NULL),
('vision', 'Our Vision', 'To be the most trusted audit partner for businesses seeking financial clarity, integrity, and growth in an ever-evolving economic landscape. We aspire to set the standard for professional excellence and client service in the audit profession.', NULL);
