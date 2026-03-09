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
      { reference: "numbered-github",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-prereq",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-push",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-connect",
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
          children: [new TextRun({ text: "GITHUB PUBLISHING & VPS DEPLOYMENT", size: 48, bold: true, color: colors.primary, font: "Times New Roman" })]
        }),
        new Paragraph({ 
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
          children: [new TextRun({ text: "Step-by-Step Guide", size: 28, color: colors.secondary, font: "Times New Roman" })]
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
          children: [new TextRun({ text: "Sahlaway GitHub & VPS Guide", color: colors.secondary, size: 20 })]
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
          children: [new TextRun({ text: "This guide provides step-by-step instructions for publishing the Sahlaway Umrah Booking Platform to GitHub and deploying it on an Ubuntu VPS server. Following these instructions will result in a fully functional, secure, and production-ready application accessible via your domain name with HTTPS encryption.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.1 What You Will Achieve")] }),
        new Paragraph({ 
          numbering: { reference: "bullet-list", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Source code hosted on GitHub with version control", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "bullet-list", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Production deployment on Ubuntu VPS with PM2 process management", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "bullet-list", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Nginx reverse proxy with SSL/HTTPS encryption", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "bullet-list", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Automated database backups and easy update process", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1.2 Prerequisites")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Before starting, ensure you have the following prerequisites ready. These are essential for both the GitHub publishing and VPS deployment processes.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-prereq", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "GitHub Account: A registered GitHub account with SSH key configured", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-prereq", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "VPS Server: Ubuntu 22.04 or 24.04 LTS with root access", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-prereq", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Domain Name: A registered domain pointed to your VPS IP address", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-prereq", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Local Development: Git installed and configured on your machine", color: colors.bodyText })]
        }),
        
        // Section 2: Publishing to GitHub
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("2. Publishing to GitHub")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "This section covers the complete process of publishing your Sahlaway project to GitHub. Version control with Git is essential for tracking changes, collaboration, and deployment automation.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.1 Create a .gitignore File")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Before initializing Git, create a .gitignore file to exclude sensitive files and unnecessary directories from version control. This prevents committing database files, environment variables, and build artifacts to the repository.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Create .gitignore file\nnano .gitignore", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 100, after: 200, line: 312 },
          children: [new TextRun({ text: "# Dependencies\nnode_modules/\n.pnp\n.pnp.js\n\n# Build output\n.next/\nout/\nbuild/\ndist/\n\n# Database\n*.db\n*.db-journal\ndb/\nprisma/*.db\n\n# Environment files\n.env\n.env.local\n.env.development.local\n.env.test.local\n.env.production.local\n\n# Logs\n*.log\nnpm-debug.log*\nyarn-debug.log*\nyarn-error.log*\n\n# IDE\n.idea/\n.vscode/\n*.swp\n*.swo\n\n# OS files\n.DS_Store\nThumbs.db\n\n# Uploads (if any)\nuploads/\npublic/uploads/", font: "Courier New", size: 20 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.2 Initialize Git Repository")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Initialize a new Git repository in your project directory and make the initial commit. This creates the foundation for version control and enables you to track all future changes to the codebase.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Navigate to project directory\ncd /path/to/sahlaway\n\n# Initialize Git repository\ngit init\n\n# Configure Git user (if not already configured)\ngit config user.email \"your-email@example.com\"\ngit config user.name \"Your Name\"\n\n# Stage all files\ngit add .\n\n# Create initial commit\ngit commit -m \"Initial commit: Sahlaway Umrah Booking Platform\"", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.3 Create GitHub Repository")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Create a new repository on GitHub to host your code. You can create either a public or private repository depending on your needs. Private repositories are recommended for commercial projects.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-github", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Go to https://github.com and sign in to your account", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-github", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Click the '+' icon in the top-right corner and select 'New repository'", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-github", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Enter repository name: 'sahlaway' (or your preferred name)", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-github", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Add description: 'Online Umrah Booking Platform'", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-github", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Choose Public or Private visibility", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-github", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Do NOT initialize with README, .gitignore, or license (we already have these)", color: colors.bodyText })]
        }),
        new Paragraph({ 
          numbering: { reference: "numbered-github", level: 0 },
          spacing: { line: 312 },
          children: [new TextRun({ text: "Click 'Create repository'", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.4 Push to GitHub")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Connect your local repository to GitHub and push the code. You can use either HTTPS or SSH authentication. SSH is recommended for convenience if you have SSH keys configured.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Add GitHub remote (HTTPS method)\ngit remote add origin https://github.com/YOUR_USERNAME/sahlaway.git\n\n# OR Add GitHub remote (SSH method - recommended)\ngit remote add origin git@github.com:YOUR_USERNAME/sahlaway.git\n\n# Set main branch\ngit branch -M main\n\n# Push to GitHub\ngit push -u origin main", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ 
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "If using HTTPS, you will be prompted for your GitHub username and personal access token (not password). To create a personal access token, go to GitHub Settings → Developer settings → Personal access tokens.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2.5 Verify Upload")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "After pushing, visit your repository on GitHub to verify all files were uploaded correctly. Ensure that sensitive files like .env and database files are NOT visible in the repository. The repository should contain your source code, configuration files, and documentation.", color: colors.bodyText })]
        }),
        
        // Section 3: VPS Server Setup
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("3. VPS Server Setup")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "This section covers the initial configuration of your Ubuntu VPS server. Proper server setup is essential for security and provides the foundation for running the Sahlaway application in production.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.1 Connect to Your Server")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Connect to your VPS using SSH. Replace the IP address with your actual server IP address. On Windows, you can use PowerShell, Command Prompt, or PuTTY. On macOS and Linux, use the built-in terminal.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Connect via SSH\nssh root@YOUR_SERVER_IP", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.2 Update the System")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Update the package index and upgrade all installed packages to ensure the system has the latest security patches and software versions. This process may take several minutes depending on the number of available updates.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Update and upgrade packages\napt update && apt upgrade -y", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.3 Create a Non-Root User")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Running applications as root is a security risk. Create a dedicated user account with sudo privileges for daily operations and application deployment.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Create new user\nadduser sahlaway\n\n# Add to sudo group\nusermod -aG sudo sahlaway\n\n# Switch to new user\nsu - sahlaway", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.4 Configure Firewall")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Configure UFW (Uncomplicated Firewall) to allow only essential services: SSH for administration, HTTP for web traffic, and HTTPS for secure connections. The firewall will block all other incoming connections by default.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Allow essential services\nsudo ufw allow OpenSSH\nsudo ufw allow 80\nsudo ufw allow 443\n\n# Enable firewall\nsudo ufw enable\n\n# Verify status\nsudo ufw status", font: "Courier New", size: 22 })]
        }),
        
        // Section 4: Installing Dependencies
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("4. Installing Dependencies")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Install all required software components including Node.js, PM2 process manager, Nginx web server, and Git. Each component plays a crucial role in the production deployment architecture.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.1 Install Node.js 20.x")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Install Node.js 20.x LTS using the NodeSource repository. This ensures you receive the latest LTS version with security updates and bug fixes.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Add NodeSource repository\ncurl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -\n\n# Install Node.js\nsudo apt install -y nodejs\n\n# Verify installation\nnode --version\nnpm --version", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.2 Install Bun (Optional)")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Bun is a modern JavaScript runtime that provides faster package installation and script execution. It's optional but recommended for better performance.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Install Bun\ncurl -fsSL https://bun.sh/install | bash\n\n# Reload shell\nsource ~/.bashrc\n\n# Verify installation\nbun --version", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.3 Install PM2")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "PM2 is a production process manager for Node.js applications. It provides automatic restarts, logging, clustering, and keeps your application running continuously.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Install PM2 globally\nsudo npm install -g pm2\n\n# Configure PM2 to start on boot\npm2 startup systemd\n\n# Run the command it outputs (example):\n# sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u sahlaway --hp /home/sahlaway", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.4 Install Nginx")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Nginx serves as a reverse proxy, forwarding requests to your Node.js application while handling SSL termination and static file serving for improved performance.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Install Nginx\nsudo apt install -y nginx\n\n# Start and enable Nginx\nsudo systemctl start nginx\nsudo systemctl enable nginx\n\n# Verify status\nsudo systemctl status nginx", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.5 Install Git")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Git is required to clone the repository from GitHub. Most Ubuntu servers come with Git pre-installed, but we verify and install if necessary.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Install Git\nsudo apt install -y git\n\n# Verify installation\ngit --version", font: "Courier New", size: 22 })]
        }),
        
        // Section 5: Deploy the Application
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("5. Deploy the Application")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Deploy the Sahlaway application by cloning from GitHub, installing dependencies, configuring environment variables, and building for production.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.1 Clone from GitHub")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Clone the repository from GitHub to your server. We recommend using /var/www as the standard location for web applications.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Create application directory\nsudo mkdir -p /var/www/sahlaway\nsudo chown -R $USER:$USER /var/www/sahlaway\n\n# Clone repository\ncd /var/www/sahlaway\ngit clone https://github.com/YOUR_USERNAME/sahlaway.git .\n\n# Or using SSH:\n# git clone git@github.com:YOUR_USERNAME/sahlaway.git .", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.2 Install Dependencies")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Install all Node.js dependencies required by the application. Using Bun is recommended for faster installation.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Navigate to project\ncd /var/www/sahlaway\n\n# Install dependencies using Bun (recommended)\nbun install\n\n# OR using npm\nnpm install", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.3 Configure Environment Variables")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Create the production environment file with all necessary configuration. Generate a secure secret key for authentication.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Create .env file\nnano .env", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 100, after: 200, line: 312 },
          children: [new TextRun({ text: "# Add the following content:\nDATABASE_URL=\"file:./prisma/prod.db\"\nNEXTAUTH_SECRET=\"your-secure-random-string-here\"\nNEXTAUTH_URL=\"https://your-domain.com\"\nNODE_ENV=\"production\"\nPORT=\"3000\"", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 100, after: 200, line: 312 },
          children: [new TextRun({ text: "# Generate a secure secret\nopenssl rand -base64 32", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.4 Setup Database")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Initialize the SQLite database with Prisma. Generate the Prisma client and push the schema to create the database tables.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Generate Prisma client\nnpx prisma generate\n\n# Create database tables\nnpx prisma db push\n\n# Seed database (if applicable)\nnpx prisma db seed", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.5 Build the Application")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Build the Next.js application for production. This compiles TypeScript, optimizes assets, and creates an optimized production bundle.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Build for production\nbun run build\n\n# OR using npm\nnpm run build", font: "Courier New", size: 22 })]
        }),
        
        // Section 6: Configure Nginx
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("6. Configure Nginx")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Configure Nginx as a reverse proxy to forward requests to your Node.js application running on port 3000.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.1 Create Nginx Configuration")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Create a new Nginx server block configuration for your domain. Replace 'your-domain.com' with your actual domain name.", color: colors.bodyText })]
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
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6.2 Enable Configuration")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Enable the site configuration by creating a symbolic link and test the Nginx configuration for syntax errors.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Enable site\nsudo ln -s /etc/nginx/sites-available/sahlaway /etc/nginx/sites-enabled/\n\n# Remove default site (optional)\nsudo rm /etc/nginx/sites-enabled/default\n\n# Test configuration\nsudo nginx -t\n\n# Reload Nginx\nsudo systemctl reload nginx", font: "Courier New", size: 22 })]
        }),
        
        // Section 7: SSL Configuration
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("7. SSL Configuration")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Secure your application with HTTPS using free SSL certificates from Let's Encrypt. SSL encryption protects data transmitted between users and your server.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.1 Install Certbot")] }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Install Certbot\nsudo apt install -y certbot python3-certbot-nginx", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("7.2 Obtain SSL Certificate")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Run Certbot to obtain and automatically configure SSL certificates. Certbot will modify your Nginx configuration to use HTTPS.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Obtain SSL certificate\nsudo certbot --nginx -d your-domain.com -d www.your-domain.com\n\n# Follow prompts:\n# 1. Enter your email\n# 2. Agree to terms\n# 3. Choose to redirect HTTP to HTTPS (recommended)\n\n# Test auto-renewal\nsudo certbot renew --dry-run", font: "Courier New", size: 22 })]
        }),
        
        // Section 8: Start the Application
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("8. Start the Application")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Start the Sahlaway application using PM2 for production-grade process management with automatic restarts.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("8.1 Create PM2 Configuration")] }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Create ecosystem file\ncd /var/www/sahlaway\nnano ecosystem.config.js", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 100, after: 200, line: 312 },
          children: [new TextRun({ text: "module.exports = {\n  apps: [{\n    name: 'sahlaway',\n    script: 'npm',\n    args: 'start',\n    cwd: '/var/www/sahlaway',\n    env: {\n      NODE_ENV: 'production',\n      PORT: 3000\n    },\n    instances: 1,\n    autorestart: true,\n    watch: false,\n    max_memory_restart: '1G'\n  }]\n};", font: "Courier New", size: 20 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("8.2 Start with PM2")] }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Start application\npm2 start ecosystem.config.js\n\n# Save PM2 process list\npm2 save\n\n# Verify status\npm2 status\n\n# View logs\npm2 logs sahlaway", font: "Courier New", size: 22 })]
        }),
        
        // Section 9: Maintenance
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("9. Maintenance & Updates")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "This section covers routine maintenance tasks including updating the application and creating database backups.", color: colors.bodyText })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("9.1 Update Application")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "When new code changes are pushed to GitHub, pull the latest changes and restart the application.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, after: 200, line: 312 },
          children: [new TextRun({ text: "# Navigate to project\ncd /var/www/sahlaway\n\n# Pull latest changes\ngit pull origin main\n\n# Install new dependencies\nbun install\n\n# Run database migrations\nnpx prisma generate\nnpx prisma db push\n\n# Rebuild\nbun run build\n\n# Restart PM2\npm2 restart sahlaway", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("9.2 Database Backup")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "Set up automated database backups using cron jobs. SQLite databases can be backed up by simply copying the database file.", color: colors.bodyText })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 200, line: 312 },
          children: [new TextRun({ text: "# Create backup directory\nmkdir -p ~/backups\n\n# Create backup script\nnano ~/backup.sh", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 100, line: 312 },
          children: [new TextRun({ text: "#!/bin/bash\nDATE=$(date +%Y%m%d_%H%M%S)\ncp /var/www/sahlaway/prisma/prod.db ~/backups/sahlaway_$DATE.db\nfind ~/backups -name \"sahlaway_*.db\" -mtime +30 -delete", font: "Courier New", size: 22 })]
        }),
        new Paragraph({ 
          shading: { fill: "F5F5F5", type: ShadingType.CLEAR },
          spacing: { before: 100, after: 200, line: 312 },
          children: [new TextRun({ text: "# Make executable\nchmod +x ~/backup.sh\n\n# Add to cron (daily at 2 AM)\ncrontab -e\n# Add: 0 2 * * * /home/sahlaway/backup.sh", font: "Courier New", size: 22 })]
        }),
        
        // Section 10: Quick Reference
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("10. Quick Reference Commands")] }),
        new Paragraph({ 
          spacing: { line: 312 },
          children: [new TextRun({ text: "The following table provides a quick reference for common commands used in managing the Sahlaway deployment.", color: colors.bodyText })]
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
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Task", bold: true, size: 22 })] })]
                }),
                new TableCell({
                  borders: cellBorders,
                  shading: { fill: colors.tableBg, type: ShadingType.CLEAR },
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Command", bold: true, size: 22 })] })]
                })
              ]
            }),
            new TableRow({ children: [
              new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "View app status", size: 22 })] })] }),
              new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "pm2 status", font: "Courier New", size: 20 })] })] })
            ]}),
            new TableRow({ children: [
              new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "View logs", size: 22 })] })] }),
              new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "pm2 logs sahlaway", font: "Courier New", size: 20 })] })] })
            ]}),
            new TableRow({ children: [
              new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "Restart app", size: 22 })] })] }),
              new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "pm2 restart sahlaway", font: "Courier New", size: 20 })] })] })
            ]}),
            new TableRow({ children: [
              new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "Stop app", size: 22 })] })] }),
              new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "pm2 stop sahlaway", font: "Courier New", size: 20 })] })] })
            ]}),
            new TableRow({ children: [
              new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "Reload Nginx", size: 22 })] })] }),
              new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "sudo systemctl reload nginx", font: "Courier New", size: 20 })] })] })
            ]}),
            new TableRow({ children: [
              new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "Test Nginx config", size: 22 })] })] }),
              new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "sudo nginx -t", font: "Courier New", size: 20 })] })] })
            ]}),
            new TableRow({ children: [
              new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "Update from GitHub", size: 22 })] })] }),
              new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: "git pull && bun install && bun run build && pm2 restart sahlaway", font: "Courier New", size: 20 })] })] })
            ]})
          ]
        }),
        new Paragraph({ spacing: { before: 100 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Table 1: Common Management Commands", size: 18, italics: true, color: colors.secondary })] }),
        new Paragraph({ 
          spacing: { before: 400 },
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Congratulations! Your Sahlaway platform is now live!", size: 24, bold: true, color: colors.primary })]
        })
      ]
    }
  ]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('/home/z/my-project/download/Sahlaway_GitHub_VPS_Guide.docx', buffer);
  console.log('Document generated: /home/z/my-project/download/Sahlaway_GitHub_VPS_Guide.docx');
});
