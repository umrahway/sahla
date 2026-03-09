const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, 
        Header, Footer, AlignmentType, LevelFormat, HeadingLevel, BorderStyle, 
        WidthType, ShadingType, VerticalAlign, PageNumber, PageBreak,
        TableOfContents } = require('docx');
const fs = require('fs');

// Color palette - Midnight Code (tech-focused)
const colors = {
  primary: "020617",
  bodyText: "1E293B",
  secondary: "64748B",
  accent: "94A3B8",
  tableBg: "F8FAFC"
};

// Table borders
const tableBorder = { style: BorderStyle.SINGLE, size: 12, color: colors.primary };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } };

// Create the document
const doc = new Document({
  styles: {
    default: { document: { run: { font: "Times New Roman", size: 24 } } },
    paragraphStyles: [
      { id: "Title", name: "Title", basedOn: "Normal",
        run: { size: 56, bold: true, color: colors.primary, font: "Times New Roman" },
        paragraph: { spacing: { before: 240, after: 120 }, alignment: AlignmentType.CENTER } },
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, color: colors.primary, font: "Times New Roman" },
        paragraph: { spacing: { before: 400, after: 200 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, color: colors.bodyText, font: "Times New Roman" },
        paragraph: { spacing: { before: 300, after: 150 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, color: colors.secondary, font: "Times New Roman" },
        paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 2 } }
    ]
  },
  numbering: {
    config: [
      { reference: "bullet-list",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-intro",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-prereq",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-vps",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-node",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-deploy",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-db",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-nginx",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-ssl",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-pm2",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-update",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-trouble",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }
    ]
  },
  sections: [
    // Cover Page
    {
      properties: { page: { margin: { top: 0, right: 0, bottom: 0, left: 0 } } },
      children: [
        new Paragraph({ spacing: { before: 3000 }, children: [] }),
        new Paragraph({ 
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
          children: [new TextRun({ text: "SAHLAWAY", size: 72, bold: true, color: colors.primary, font: "Times New Roman" })]
        }),
        new Paragraph({ 
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
          children: [new TextRun({ text: "Umrah Booking Platform", size: 36, color: colors.secondary, font: "Times New Roman" })]
        }),
        new Paragraph({ spacing: { before: 400 }, children: [] }),
        new Paragraph({ 
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
          children: [new TextRun({ text: "DEPLOYMENT GUIDE", size: 48, bold: true, color: colors.primary, font: "Times New Roman" })]
        }),
        new Paragraph({ 
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
          children: [new TextRun({ text: "Ubuntu VPS Step-by-Step Instructions", size: 28, color: colors.secondary, font: "Times New Roman" })]
        }),
        new Paragraph({ spacing: { before: 2000 }, children: [] }),
        new Paragraph({ 
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Version 1.0", size: 22, color: colors.accent, font: "Times New Roman" })]
        })
      ]
    },
    // Table of Contents
    {
      properties: { page: { margin: { top: 1800, right: 1440, bottom: 1440, left: 1440 } } },
      headers: {
        default: new Header({ children: [new Paragraph({ 
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: "Sahlaway Deployment Guide", color: colors.secondary, size: 20 })]
        })] })
      },
      footers: {
        default: new Footer({ children: [new Paragraph({ 
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Page ", size: 20 }), new TextRun({ children: [PageNumber.CURRENT], size: 20 }), new TextRun({ text: " of ", size: 20 }), new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 20 })]
        })] })
      },
      children: [
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Table of Contents")] }),
        new TableOfContents("Table of Contents", { hyperlink: true, headingStyleRange: "1-3" }),
        new Paragraph({ 
          alignment: AlignmentType.CENTER,
          spacing: { before: 200 },
          children: [new TextRun({ text: "Note: Right-click the Table of Contents and select 'Update Field' to refresh page numbers.", color: "999999", size: 18, italics: true })]
        }),
        new Paragraph({ children: [new PageBreak()] }),
        
        // Section 1: Introduction
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("1. Introduction")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "This guide provides comprehensive step-by-step instructions for deploying the Sahlaway Umrah Booking Platform on an Ubuntu Virtual Private Server (VPS). Sahlaway is a full-stack Next.js 16.1.3 application with Prisma ORM and SQLite database, designed to facilitate online Umrah booking services. The platform includes user authentication, booking management, document uploads, and an administrative panel for managing users, packages, and bookings.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Deploying on a VPS gives you complete control over your hosting environment, allowing for customization, scalability, and cost-effectiveness compared to managed hosting solutions. This guide assumes no prior server administration experience and walks through every step from initial server setup to production deployment with SSL certificates.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.1 What You Will Achieve")] }),
        new Paragraph({ 
          numbering: { reference: "bullet-list", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "A fully functional Sahlaway platform accessible via your domain name", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "bullet-list", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "HTTPS encryption with free SSL certificates from Let's Encrypt", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "bullet-list", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Process management with PM2 for automatic restarts and logging", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "bullet-list", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Nginx reverse proxy for optimal performance and security", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "bullet-list", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Automated database backups and maintenance procedures", color: colors.bodyText })]
        }),
        
        // Section 2: Prerequisites
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("2. Prerequisites")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Before beginning the deployment process, ensure you have the following requirements in place. These prerequisites are essential for a successful deployment and will be referenced throughout this guide.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.1 Server Requirements")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "The Sahlaway platform has modest resource requirements but adequate specifications ensure smooth operation under normal load conditions. For production environments handling multiple concurrent users, consider scaling up these minimum specifications.", color: colors.bodyText })]
        }),
        new Table({
          columnWidths: [3500, 5500],
          margins: { top: 100, bottom: 100, left: 180, right: 180 },
          rows: [
            new TableRow({
              tableHeader: true,
              children: [
                new TableCell({
                  borders: cellBorders,
                  shading: { fill: colors.tableBg, type: ShadingType.CLEAR },
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Component", bold: true, size: 22 })] })]
                }),
                new TableCell({
                  borders: cellBorders,
                  shading: { fill: colors.tableBg, type: ShadingType.CLEAR },
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Minimum Requirement", bold: true, size: 22 })] })]
                })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "Operating System", size: 22 })] })] }),
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "Ubuntu 22.04 LTS or 24.04 LTS", size: 22 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "CPU", size: 22 })] })] }),
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "1 vCPU (2 vCPU recommended)", size: 22 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "RAM", size: 22 })] })] }),
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "1GB (2GB recommended)", size: 22 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "Storage", size: 22 })] })] }),
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "20GB SSD minimum", size: 22 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "Bandwidth", size: 22 })] })] }),
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "1TB monthly transfer", size: 22 })] })] })
              ]
            })
          ]
        }),
        new Paragraph({ spacing: { before: 100 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Table 1: Server Requirements", size: 18, italics: true, color: colors.secondary })] }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.2 Required Information")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Gather the following information before starting. You will need to reference these details multiple times during the deployment process. Keep this information secure and readily accessible.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-prereq", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "VPS IP Address: The public IP address assigned to your server (e.g., 123.45.67.89)", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-prereq", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Root Login Credentials: Username and password or SSH key for server access", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-prereq", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Domain Name: A registered domain pointed to your VPS IP address (e.g., sahlaway.com)", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-prereq", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Email Address: For SSL certificate registration and system notifications", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-prereq", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "GitHub Repository: Access to the Sahlaway source code repository", color: colors.bodyText })]
        }),
        
        // Section 3: Initial VPS Setup
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("3. Initial VPS Setup")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "The initial setup phase establishes a secure foundation for your server. This includes system updates, user creation, firewall configuration, and SSH hardening. These steps are critical for security and should not be skipped or modified without understanding the implications.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.1 Connect to Your Server")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Open a terminal on your local machine and connect to your VPS using SSH. Replace the IP address with your actual server IP. On Windows, you can use PowerShell, Command Prompt, or tools like PuTTY. On macOS and Linux, use the built-in terminal application.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "ssh root@YOUR_SERVER_IP", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "When prompted, enter your root password. Note that the cursor will not move as you type the password for security reasons. Once authenticated, you will see the server's welcome message and command prompt.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.2 Update the System")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Keeping your system updated is essential for security and stability. Run the following commands to update the package index and upgrade all installed packages. This process may take several minutes depending on the number of available updates and your server's internet connection speed.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "apt update && apt upgrade -y", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.3 Create a Non-Root User")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Running applications as root is a security risk. Create a dedicated user account with sudo privileges for daily operations. Replace 'sahlaway' with your preferred username if desired, but remember to update all subsequent commands accordingly.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Create a new user\nadduser sahlaway\n\n# Add to sudo group\nusermod -aG sudo sahlaway\n\n# Switch to the new user\nsu - sahlaway", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.4 Configure the Firewall")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "UFW (Uncomplicated Firewall) provides an easy way to configure iptables rules. Configure the firewall to allow only essential services: SSH for administration, HTTP for web traffic, and HTTPS for secure connections. The firewall will block all other incoming connections by default.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Allow essential services\nsudo ufw allow OpenSSH\nsudo ufw allow 80\nsudo ufw allow 443\n\n# Enable firewall\nsudo ufw enable\n\n# Verify status\nsudo ufw status", font: "Courier New", size: 22 })]
        }),
        
        // Section 4: Installing Dependencies
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("4. Installing Dependencies")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "This section covers installing all required software components: Node.js runtime, PM2 process manager, Nginx web server, and Git for source code management. Each component plays a crucial role in the deployment architecture.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.1 Install Node.js 20.x")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Sahlaway requires Node.js 20.x or higher for optimal performance and compatibility. We will use the NodeSource repository to install the latest LTS version. This method ensures you receive the most recent security patches and features.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Download and run the NodeSource setup script\ncurl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -\n\n# Install Node.js\nsudo apt install -y nodejs\n\n# Verify installation\nnode --version\nnpm --version", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.2 Install Bun (Alternative to npm)")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Bun is a modern JavaScript runtime and package manager that offers significantly faster installation times compared to npm. Sahlaway uses Bun for development and can optionally use it in production. Install it alongside Node.js for flexibility.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Install Bun\ncurl -fsSL https://bun.sh/install | bash\n\n# Reload shell to apply changes\nsource ~/.bashrc\n\n# Verify installation\nbun --version", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.3 Install PM2")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "PM2 is a production process manager for Node.js applications that provides automatic restarts, load balancing, logging, and monitoring capabilities. It keeps your application running continuously and restarts it automatically if it crashes or encounters errors.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Install PM2 globally\nsudo npm install -g pm2\n\n# Set up PM2 to start on system boot\npm2 startup systemd\n\n# Follow the command it outputs (will look like:)\n# sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u sahlaway --hp /home/sahlaway", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.4 Install Nginx")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Nginx serves as a reverse proxy, forwarding incoming HTTP requests to your Node.js application while handling SSL termination, static file serving, and load balancing. This architecture improves security and performance significantly.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Install Nginx\nsudo apt install -y nginx\n\n# Start and enable Nginx\nsudo systemctl start nginx\nsudo systemctl enable nginx\n\n# Verify Nginx is running\nsudo systemctl status nginx", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.5 Install Git")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Git is required to clone the Sahlaway repository from GitHub and for future updates. Most Ubuntu servers come with Git pre-installed, but we verify and install it if necessary to ensure you have the latest version available in the package repository.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Install Git\nsudo apt install -y git\n\n# Verify installation\ngit --version", font: "Courier New", size: 22 })]
        }),
        
        // Section 5: Deploying the Application
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("5. Deploying the Application")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Now we will deploy the Sahlaway application to your server. This involves cloning the source code, installing dependencies, configuring environment variables, building the production bundle, and initializing the database. Follow each step carefully to ensure a successful deployment.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.1 Clone the Repository")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Create a directory for your application and clone the Sahlaway repository. We recommend using /var/www as the standard location for web applications, but you can choose any directory that suits your organizational preferences.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Create application directory\nsudo mkdir -p /var/www/sahlaway\nsudo chown -R $USER:$USER /var/www/sahlaway\n\n# Clone the repository\ncd /var/www/sahlaway\ngit clone https://github.com/YOUR_USERNAME/sahlaway.git .\n\n# Or if you have the project files, upload them using SCP or SFTP", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.2 Install Project Dependencies")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Install all Node.js dependencies required by the application. Using Bun is recommended for faster installation, but npm works equally well. The installation process may take a few minutes depending on your server's internet connection.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Navigate to project directory\ncd /var/www/sahlaway\n\n# Install dependencies using Bun (recommended)\nbun install\n\n# OR using npm\nnpm install", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.3 Configure Environment Variables")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Create a production environment file with all necessary configuration variables. This file contains sensitive information including database credentials and authentication secrets. Never commit this file to version control.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Create .env file\nnano .env\n\n# Add the following content (adjust values as needed):", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 100, after: 200, line: 312 },
          children: [new TextRun({ text: "# Database\nDATABASE_URL=\"file:./prisma/dev.db\"\n\n# Authentication\nNEXTAUTH_SECRET=\"your-very-long-random-secret-key-here\"\nNEXTAUTH_URL=\"https://your-domain.com\"\n\n# Application\nNODE_ENV=\"production\"\nPORT=\"3000\"", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Generate a secure NEXTAUTH_SECRET using the following command. This secret is used to encrypt JWT tokens and other sensitive data. Keep it secure and never share it publicly.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Generate a random secret\nopenssl rand -base64 32", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.4 Build the Application")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Build the Next.js application for production. This process compiles TypeScript, optimizes assets, and creates an optimized production bundle. The build process may take several minutes depending on your server's resources.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Build the application\nbun run build\n\n# OR using npm\nnpm run build", font: "Courier New", size: 22 })]
        }),
        
        // Section 6: Database Setup
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("6. Database Setup")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Sahlaway uses SQLite with Prisma ORM for data storage. This section covers database initialization, schema migration, and seeding initial data. SQLite is file-based and requires no additional server setup, making it ideal for small to medium deployments.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.1 Initialize the Database")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Run Prisma commands to create the database file and apply the schema. This creates all necessary tables, indexes, and relationships defined in your Prisma schema file. The push command is used for SQLite instead of migrate for simplicity.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Generate Prisma Client\nnpx prisma generate\n\n# Push schema to database\nnpx prisma db push\n\n# If you have a seed file, run it\nnpx prisma db seed", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.2 Verify Database")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Verify that the database was created successfully and contains the expected tables. Prisma Studio provides a visual interface for database inspection, but can also use command-line tools for verification.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Check database file exists\nls -la prisma/\n\n# View database tables (optional)\nsqlite3 prisma/dev.db \".tables\"", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.3 Database Backup Setup")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Set up automated database backups to prevent data loss. SQLite databases can be backed up simply by copying the database file. Create a backup script and schedule it with cron for daily automated backups.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Create backup directory\nmkdir -p ~/backups\n\n# Create backup script\nnano ~/backup-db.sh", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 100, line: 312 },
          children: [new TextRun({ text: "#!/bin/bash\nDATE=$(date +%Y%m%d_%H%M%S)\ncp /var/www/sahlaway/prisma/dev.db ~/backups/sahlaway_$DATE.db\n# Keep only last 30 days\nfind ~/backups -name \"sahlaway_*.db\" -mtime +30 -delete", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 100, line: 312 },
          children: [new TextRun({ text: "# Make script executable\nchmod +x ~/backup-db.sh\n\n# Add to cron (daily at 2 AM)\ncrontab -e\n# Add this line:\n0 2 * * * /home/sahlaway/backup-db.sh", font: "Courier New", size: 22 })]
        }),
        
        // Section 7: Nginx Configuration
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("7. Nginx Configuration")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Configure Nginx as a reverse proxy to forward requests to your Next.js application. This setup provides SSL termination, static file caching, and improved security headers. Nginx handles incoming HTTP/HTTPS requests and proxies them to the Node.js application running on port 3000.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.1 Create Nginx Configuration")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Create a new Nginx server block configuration for your domain. Replace 'your-domain.com' with your actual domain name. This configuration sets up the reverse proxy and includes recommended security headers.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Create Nginx configuration\nsudo nano /etc/nginx/sites-available/sahlaway", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 100, after: 200, line: 312 },
          children: [new TextRun({ text: "server {\n    listen 80;\n    listen [::]:80;\n    server_name your-domain.com www.your-domain.com;\n\n    location / {\n        proxy_pass http://localhost:3000;\n        proxy_http_version 1.1;\n        proxy_set_header Upgrade $http_upgrade;\n        proxy_set_header Connection 'upgrade';\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n        proxy_set_header X-Forwarded-Proto $scheme;\n        proxy_cache_bypass $http_upgrade;\n    }\n}", font: "Courier New", size: 20 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.2 Enable the Configuration")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Enable the site configuration by creating a symbolic link and test the Nginx configuration for syntax errors before reloading the service.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Enable the site\nsudo ln -s /etc/nginx/sites-available/sahlaway /etc/nginx/sites-enabled/\n\n# Remove default site (optional)\nsudo rm /etc/nginx/sites-enabled/default\n\n# Test configuration\nsudo nginx -t\n\n# Reload Nginx\nsudo systemctl reload nginx", font: "Courier New", size: 22 })]
        }),
        
        // Section 8: SSL Configuration
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("8. SSL Configuration")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Secure your application with HTTPS using free SSL certificates from Let's Encrypt. SSL encryption protects data transmitted between users and your server, builds trust with visitors, and is required for many modern web features. Certbot automates the entire process.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("8.1 Install Certbot")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Install Certbot and the Nginx plugin for automated certificate management. Certbot will automatically obtain, install, and renew SSL certificates from Let's Encrypt.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Install Certbot\nsudo apt install -y certbot python3-certbot-nginx", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("8.2 Obtain SSL Certificate")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Run Certbot to obtain and install the SSL certificate. Certbot will automatically modify your Nginx configuration to use HTTPS. Ensure your domain DNS records are properly pointing to your server before running this command.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Obtain SSL certificate\nsudo certbot --nginx -d your-domain.com -d www.your-domain.com\n\n# Follow the prompts:\n# 1. Enter your email address\n# 2. Agree to terms of service\n# 3. Choose to redirect HTTP to HTTPS (recommended)", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("8.3 Test Auto-Renewal")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Let's Encrypt certificates are valid for 90 days. Certbot sets up automatic renewal, but verify it works correctly. The dry run test ensures the renewal process will function when certificates approach expiration.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Test auto-renewal\nsudo certbot renew --dry-run", font: "Courier New", size: 22 })]
        }),
        
        // Section 9: PM2 Process Management
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("9. PM2 Process Management")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Start the Sahlaway application using PM2 for production-grade process management. PM2 provides automatic restarts, clustering, logging, and monitoring capabilities essential for a production deployment.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("9.1 Start the Application")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Start the Next.js application in production mode using PM2. We create an ecosystem configuration file for better process management with defined environment variables and restart policies.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Create PM2 ecosystem file\nnano ecosystem.config.js", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 100, after: 200, line: 312 },
          children: [new TextRun({ text: "module.exports = {\n  apps: [{\n    name: 'sahlaway',\n    script: 'npm',\n    args: 'start',\n    cwd: '/var/www/sahlaway',\n    env: {\n      NODE_ENV: 'production',\n      PORT: 3000\n    },\n    instances: 1,\n    autorestart: true,\n    watch: false,\n    max_memory_restart: '1G'\n  }]\n};", font: "Courier New", size: 20 })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 100, line: 312 },
          children: [new TextRun({ text: "# Start application with PM2\npm2 start ecosystem.config.js\n\n# Save PM2 process list\npm2 save\n\n# Verify application is running\npm2 status", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("9.2 PM2 Commands Reference")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "The following table lists essential PM2 commands for managing your application. Familiarize yourself with these commands for daily operations and troubleshooting.", color: colors.bodyText })]
        }),
        new Table({
          columnWidths: [4000, 5000],
          margins: { top: 100, bottom: 100, left: 180, right: 180 },
          rows: [
            new TableRow({
              tableHeader: true,
              children: [
                new TableCell({
                  borders: cellBorders,
                  shading: { fill: colors.tableBg, type: ShadingType.CLEAR },
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Command", bold: true, size: 22 })] })]
                }),
                new TableCell({
                  borders: cellBorders,
                  shading: { fill: colors.tableBg, type: ShadingType.CLEAR },
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Description", bold: true, size: 22 })] })]
                })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "pm2 status", font: "Courier New", size: 20 })] })] }),
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "List all running processes", size: 22 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "pm2 logs sahlaway", font: "Courier New", size: 20 })] })] }),
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "View application logs", size: 22 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "pm2 restart sahlaway", font: "Courier New", size: 20 })] })] }),
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "Restart the application", size: 22 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "pm2 stop sahlaway", font: "Courier New", size: 20 })] })] }),
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "Stop the application", size: 22 })] })] })
              ]
            }),
            new TableRow({
              children: [
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "pm2 monit", font: "Courier New", size: 20 })] })] }),
                new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "Open monitoring dashboard", size: 22 })] })] })
              ]
            })
          ]
        }),
        new Paragraph({ spacing: { before: 100 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Table 2: Essential PM2 Commands", size: 18, italics: true, color: colors.secondary })] }),
        
        // Section 10: Updates and Maintenance
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("10. Updates and Maintenance")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Regular maintenance ensures your application remains secure, performant, and up-to-date. This section covers the update process and routine maintenance tasks that should be performed periodically.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("10.1 Updating the Application")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "When new code changes are pushed to the repository, follow this process to update your production server. Always test updates in a staging environment before applying to production when possible.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Navigate to application directory\ncd /var/www/sahlaway\n\n# Pull latest changes\ngit pull origin main\n\n# Install/update dependencies\nbun install\n\n# Run database migrations if any\nnpx prisma generate\nnpx prisma db push\n\n# Rebuild application\nbun run build\n\n# Restart PM2\npm2 restart sahlaway", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("10.2 System Updates")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Keep the server operating system and installed packages updated for security. Schedule regular maintenance windows to apply system updates, preferably monthly or as security patches are released.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Update system packages\nsudo apt update && sudo apt upgrade -y\n\n# Clean up unused packages\nsudo apt autoremove -y", font: "Courier New", size: 22 })]
        }),
        
        // Section 11: Troubleshooting
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("11. Troubleshooting")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "This section provides solutions for common issues you may encounter during deployment or operation. Each problem includes diagnostic steps and resolution instructions.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("11.1 Application Not Starting")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "If the application fails to start, check PM2 logs for error messages. Common causes include missing environment variables, database connection issues, or dependency problems. Use the following commands to diagnose and resolve startup issues.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Check PM2 logs\npm2 logs sahlaway --lines 100\n\n# Check for port conflicts\nsudo lsof -i :3000\n\n# Verify environment file exists\ncat .env\n\n# Rebuild if necessary\nbun run build", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("11.2 Database Errors")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Database errors typically occur when the schema and database are out of sync. Prisma provides tools to diagnose and fix database issues. Always backup your database before making schema changes.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Check database integrity\nnpx prisma validate\n\n# Reset database (CAUTION: loses all data)\nnpx prisma db push --force-reset\n\n# Re-seed database\nnpx prisma db seed", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("11.3 SSL Certificate Issues")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "If SSL certificates fail to renew or visitors see certificate warnings, verify the certificate status and force renewal if necessary. Certificate issues can also occur if DNS records have changed or domain ownership cannot be verified.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Check certificate status\nsudo certbot certificates\n\n# Force renewal\nsudo certbot renew --force-renewal\n\n# Reload Nginx\nsudo systemctl reload nginx", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("11.4 Performance Issues")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "If the application runs slowly, monitor resource usage and optimize as needed. Performance issues often stem from insufficient memory, unoptimized queries, or high traffic volumes. Consider scaling resources if performance problems persist after optimization.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Monitor system resources\nhtop\n\n# Check PM2 monitoring\npm2 monit\n\n# Check Nginx logs for slow requests\ntail -f /var/log/nginx/error.log\n\n# Increase PM2 memory limit if needed\npm2 start ecosystem.config.js --max-memory-restart 2G", font: "Courier New", size: 22 })]
        }),
        
        // Section 12: Quick Reference Checklist
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("12. Quick Reference Checklist")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Use this checklist to verify all deployment steps have been completed successfully. Each item should be checked and confirmed before considering the deployment complete.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-trouble", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Server is updated and secured (firewall enabled, non-root user created)", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-trouble", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Node.js 20.x, PM2, and Nginx are installed", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-trouble", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Application code is deployed and dependencies installed", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-trouble", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Environment variables are configured correctly", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-trouble", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Database is initialized and seeded", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-trouble", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Application builds without errors", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-trouble", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "PM2 is running the application and starts on boot", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-trouble", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Nginx is configured as reverse proxy", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-trouble", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "SSL certificate is installed and HTTPS is working", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-trouble", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Application is accessible at your domain", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-trouble", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Database backups are configured", color: colors.bodyText })]
        }),
        new Paragraph({ 
          spacing: { before: 400 },
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Congratulations! Your Sahlaway platform is now deployed and ready for use.", size: 24, bold: true, color: colors.primary })]
        })
      ]
    }
  ]
});

// Generate and save the document
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('/home/z/my-project/download/Sahlaway_Ubuntu_VPS_Deployment_Guide.docx', buffer);
  console.log('Document generated successfully: /home/z/my-project/download/Sahlaway_Ubuntu_VPS_Deployment_Guide.docx');
});
