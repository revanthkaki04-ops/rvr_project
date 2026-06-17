// SiteSupply App JavaScript Engine

// ----------------------------------------------------
// 1. Initial State Data & Simulation Database
// ----------------------------------------------------
const DEFAULT_PROJECTS = [
  { id: "proj-1", project_name: "Project A - Hyderabad Site", project_code: "PRJ-HYD-01", location: "Hyderabad", status: "Active" }
];

const DEFAULT_SITES = [
  { id: "site-1", project_id: "proj-1", site_name: "Gachibowli Highrise", site_code: "SITE-GAC-01", location: "Gachibowli, Hyderabad", store_manager_id: "user-2", status: "Active" }
];

const DEFAULT_MATERIALS = [
  { id: "mat-1", material_code: "MAT-CEM", material_name: "Cement", category: "Civil", unit: "kg", minimum_stock_level: 50, is_active: true },
  { id: "mat-2", material_code: "MAT-STL", material_name: "Steel Rods", category: "Structural", unit: "tons", minimum_stock_level: 5, is_active: true },
  { id: "mat-3", material_code: "MAT-DSL", material_name: "Diesel", category: "Fuel", unit: "liters", minimum_stock_level: 200, is_active: true },
  { id: "mat-4", material_code: "MAT-HLM", material_name: "Safety Helmets", category: "Safety", unit: "pieces", minimum_stock_level: 30, is_active: true },
  { id: "mat-5", material_code: "MAT-PVC", material_name: "PVC Pipes", category: "Plumbing", unit: "pieces", minimum_stock_level: 15, is_active: true }
];

const DEFAULT_INVENTORY = [
  { id: "inv-1", site_id: "site-1", material_id: "mat-1", available_quantity: 40, reserved_quantity: 0, last_updated: new Date().toISOString() },
  { id: "inv-2", site_id: "site-1", material_id: "mat-2", available_quantity: 2, reserved_quantity: 0, last_updated: new Date().toISOString() },
  { id: "inv-3", site_id: "site-1", material_id: "mat-3", available_quantity: 100, reserved_quantity: 0, last_updated: new Date().toISOString() },
  { id: "inv-4", site_id: "site-1", material_id: "mat-4", available_quantity: 25, reserved_quantity: 0, last_updated: new Date().toISOString() },
  { id: "inv-5", site_id: "site-1", material_id: "mat-5", available_quantity: 10, reserved_quantity: 0, last_updated: new Date().toISOString() }
];

const DEFAULT_USERS = [
  { id: "user-1", full_name: "Ravi Site Engineer", email: "site@rvr.com", phone: "9876543210", password: "password123", role: "Site Engineer", assigned_project_id: "proj-1", assigned_site_id: "site-1", is_active: true },
  { id: "user-2", full_name: "Suresh Store Manager", email: "store@rvr.com", phone: "9876543211", password: "password123", role: "Store Manager", assigned_project_id: "proj-1", assigned_site_id: "site-1", is_active: true },
  { id: "user-3", full_name: "Anil Project Manager", email: "manager@rvr.com", phone: "9876543212", password: "password123", role: "Project Manager", assigned_project_id: "proj-1", assigned_site_id: "site-1", is_active: true },
  { id: "user-4", full_name: "Priya Procurement", email: "procurement@rvr.com", phone: "9876543213", password: "password123", role: "Procurement Team", assigned_project_id: "", assigned_site_id: "", is_active: true },
  { id: "user-5", full_name: "Kavya Finance", email: "finance@rvr.com", phone: "9876543214", password: "password123", role: "Finance Team", assigned_project_id: "", assigned_site_id: "", is_active: true },
  { id: "user-6", full_name: "Director Admin", email: "admin@rvr.com", phone: "9876543215", password: "password123", role: "Director/Admin", assigned_project_id: "", assigned_site_id: "", is_active: true }
];

const DEFAULT_VENDORS = [
  { id: "ven-1", vendor_name: "Deccan Cement Corp", contact_person: "Mr. Murthy", phone: "9900112233", email: "deccan@cements.com", gst_number: "36AACCD8899F1Z0", address: "Industrial Zone, Hyderabad", rating: 4.5, is_active: true },
  { id: "ven-2", vendor_name: "TMT Steel Infra", contact_person: "Mrs. Sharma", phone: "9900112244", email: "sales@tmtsteel.com", gst_number: "36AABCS4455A1Z5", address: "Gachibowli, Hyderabad", rating: 4.2, is_active: true }
];

// Initial Requests to make the dashboard feel alive on load
const DEFAULT_REQUESTS = [
  {
    id: "req-1",
    request_number: "REQ-2026-0001",
    requested_by_user_id: "user-1",
    project_id: "proj-1",
    site_id: "site-1",
    material_id: "mat-4", // Safety helmets
    requested_quantity: 10,
    unit: "pieces",
    required_date: "2026-06-12",
    priority: "Normal",
    reason: "New carpentry laborers team arrived.",
    status: "Fulfilled from Store",
    created_at: "2026-06-08T09:00:00Z",
    updated_at: "2026-06-08T10:30:00Z"
  }
];

const DEFAULT_STORE_CHECKS = [
  {
    id: "check-1",
    material_request_id: "req-1",
    store_manager_id: "user-2",
    available_quantity_at_check: 25,
    issued_quantity: 10,
    shortage_quantity: 0,
    store_comment: "Issued 10 safety helmets from store stock.",
    checked_at: "2026-06-08T10:30:00Z"
  }
];

// ----------------------------------------------------
// 2. LocalStorage Helpers
// ----------------------------------------------------
function getStoreData(key, fallback) {
  const data = localStorage.getItem(`sitesupply_${key}`);
  return data ? JSON.parse(data) : fallback;
}

function setStoreData(key, value) {
  localStorage.setItem(`sitesupply_${key}`, JSON.stringify(value));
}

let DB = {
  users: getStoreData("users", DEFAULT_USERS),
  projects: getStoreData("projects", DEFAULT_PROJECTS),
  sites: getStoreData("sites", DEFAULT_SITES),
  materials: getStoreData("materials", DEFAULT_MATERIALS),
  inventory: getStoreData("inventory", DEFAULT_INVENTORY),
  vendors: getStoreData("vendors", DEFAULT_VENDORS),
  requests: getStoreData("requests", DEFAULT_REQUESTS),
  storeChecks: getStoreData("storeChecks", DEFAULT_STORE_CHECKS),
  approvals: getStoreData("approvals", []),
  procurement: getStoreData("procurement", []),
  goodsReceipts: getStoreData("goodsReceipts", []),
  invoices: getStoreData("invoices", []),
  ledger: getStoreData("ledger", []),
  notifications: getStoreData("notifications", [
    { id: "notif-1", title: "App Initialized", message: "Welcome to SiteSupply Dashboard.", type: "system", is_read: false, created_at: new Date().toISOString() }
  ]),
  demoStep: getStoreData("demoStep", 0) // Track cement demo scenario
};

function saveDB() {
  Object.keys(DB).forEach(key => {
    setStoreData(key, DB[key]);
  });
}

function resetDatabase() {
  localStorage.clear();
  location.reload();
}

// ----------------------------------------------------
// 3. App State & Router
// ----------------------------------------------------
let currentUser = DB.users[0]; // Default: Site Engineer (Ravi)
let activeScreen = "dashboard"; // Active dashboard subview
let searchFilter = "";
let pendingRequestData = null; // Stash for warnings/modals

// ----------------------------------------------------
// 4. Notification Engine
// ----------------------------------------------------
function addNotification(title, message, type = "info") {
  const notif = {
    id: "notif-" + Date.now(),
    title,
    message,
    type,
    is_read: false,
    created_at: new Date().toISOString()
  };
  DB.notifications.unshift(notif);
  saveDB();
  showToast(title, message, type);
  renderApp();
}

function showToast(title, message, type) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  
  let accent = "#3B82F6";
  if (type === "success") accent = "#10B981";
  if (type === "warning") accent = "#F59E0B";
  if (type === "danger") accent = "#EF4444";
  
  toast.style.borderLeftColor = accent;
  
  toast.innerHTML = `
    <div style="flex: 1;">
      <div style="font-weight: 700; margin-bottom: 2px;">${title}</div>
      <div style="font-size: 11.5px; color: var(--text-subtitle);">${message}</div>
    </div>
    <div style="cursor: pointer; opacity: 0.7; font-weight: 700;" onclick="this.parentElement.remove()">×</div>
  `;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 5000);
}

// ----------------------------------------------------
// 5. Guided Demo Scenarios Controller
// ----------------------------------------------------
const CEMENT_DEMO_STEPS = [
  {
    title: "1. Create Cement Request",
    description: "Switch to <b>Ravi (Site Engineer)</b>. Under Create Material Request, submit a request for <b>100 kg Cement</b> for <b>Project A</b>.",
    targetRole: "Site Engineer",
    targetUser: "site@rvr.com",
    autoAction: "createCementRequest"
  },
  {
    title: "2. Check Stock",
    description: "Switch to <b>Suresh (Store Manager)</b>. Open Pending Stock Checks, see that there is <b>40 kg Cement</b> in store, issue <b>40 kg</b>, and forward the <b>60 kg shortage</b>.",
    targetRole: "Store Manager",
    targetUser: "store@rvr.com",
    autoAction: "checkCementStock"
  },
  {
    title: "3. Approve Shortage",
    description: "Switch to <b>Anil (Project Manager)</b>. Go to Approval Queue, review the 60 kg cement shortage, and click <b>Approve</b>.",
    targetRole: "Project Manager",
    targetUser: "manager@rvr.com",
    autoAction: "approveCementShortage"
  },
  {
    title: "4. Create Purchase Order",
    description: "Switch to <b>Priya (Procurement)</b>. Go to Approved Requests, add a Vendor Quote from Deccan Cement, select it, and generate a <b>Purchase Order</b>.",
    targetRole: "Procurement Team",
    targetUser: "procurement@rvr.com",
    autoAction: "createCementPO"
  },
  {
    title: "5. Dispatch & Delivery",
    description: "As <b>Priya</b>, mark the PO status as <b>Dispatched</b>. This simulates the transit stage.",
    targetRole: "Procurement Team",
    targetUser: "procurement@rvr.com",
    autoAction: "dispatchCementPO"
  },
  {
    title: "6. Receive Cement",
    description: "Switch to <b>Suresh (Store Manager)</b>. Go to Receive Material, input the delivery challan for <b>60 kg</b>, check quality as <b>Accepted</b>, and update stock.",
    targetRole: "Store Manager",
    targetUser: "store@rvr.com",
    autoAction: "receiveCementDelivery"
  },
  {
    title: "7. Three-Way Invoice Match",
    description: "Switch to <b>Kavya (Finance)</b>. Open Invoice Matching, upload invoice details for the 60 kg cement, run verification, and mark payment as <b>Processed</b>.",
    targetRole: "Finance Team",
    targetUser: "finance@rvr.com",
    autoAction: "matchCementInvoice"
  },
  {
    title: "8. View Leadership Metrics",
    description: "Switch to <b>Director Admin</b>. See the completed cement request, updated store ledger, and global inventory audit charts.",
    targetRole: "Director/Admin",
    targetUser: "admin@rvr.com",
    autoAction: "viewDirectorDashboard"
  }
];

function runAutoDemoAction() {
  const currentStep = CEMENT_DEMO_STEPS[DB.demoStep];
  if (!currentStep) return;
  
  // Auto-switch to user
  const user = DB.users.find(u => u.email === currentStep.targetUser);
  if (user) {
    currentUser = user;
    activeScreen = "dashboard";
    addNotification("Role Switched", `Logged in as ${user.full_name} (${user.role}) for demo step.`, "info");
  }
  
  // Perform step action
  if (currentStep.autoAction === "createCementRequest") {
    // Check if cement request already exists
    const cementRequest = DB.requests.find(r => r.material_id === "mat-1" && r.status === "Pending Store Check");
    if (!cementRequest) {
      const newReq = {
        id: "req-cement-" + Date.now(),
        request_number: "REQ-2026-0002",
        requested_by_user_id: "user-1",
        project_id: "proj-1",
        site_id: "site-1",
        material_id: "mat-1", // Cement
        requested_quantity: 100,
        unit: "kg",
        required_date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // 3 days later
        priority: "High",
        reason: "Required for main floor slab casting.",
        status: "Pending Store Check",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      DB.requests.unshift(newReq);
      addNotification("Material Request Raised", "Site Engineer Ravi created request REQ-2026-0002 for 100 kg Cement.", "success");
    }
    DB.demoStep = 1;
  } 
  else if (currentStep.autoAction === "checkCementStock") {
    const req = DB.requests.find(r => r.material_id === "mat-1" && r.status === "Pending Store Check");
    if (req) {
      // Find inventory
      const inv = DB.inventory.find(i => i.material_id === "mat-1" && i.site_id === req.site_id);
      const avQty = inv ? inv.available_quantity : 40; // 40 kg
      const issueQty = avQty; // Issue 40 kg
      const shortageQty = req.requested_quantity - issueQty; // 60 kg
      
      // Deduct stock
      if (inv) {
        inv.available_quantity -= issueQty;
      }
      
      // Record store check
      const check = {
        id: "check-" + Date.now(),
        material_request_id: req.id,
        store_manager_id: currentUser.id,
        available_quantity_at_check: avQty,
        issued_quantity: issueQty,
        shortage_quantity: shortageQty,
        store_comment: "Issued 40 kg from available inventory. Shortage of 60 kg forwarded to Project Manager.",
        checked_at: new Date().toISOString()
      };
      DB.storeChecks.push(check);
      
      // Record transaction ledger
      DB.ledger.push({
        id: "led-" + Date.now(),
        site_id: req.site_id,
        material_id: req.material_id,
        transaction_type: "OUTWARD",
        quantity: issueQty,
        reference_type: "ISSUE_TO_SITE",
        reference_id: req.id,
        before_quantity: avQty,
        after_quantity: avQty - issueQty,
        created_by_user_id: currentUser.id,
        created_at: new Date().toISOString()
      });
      
      // Update request status
      req.status = "Partially Issued - Waiting for Approval";
      req.updated_at = new Date().toISOString();
      
      addNotification("Store Check Processed", "Store Manager Suresh checked stock. Issued 40 kg cement. Forwarded 60 kg shortage.", "success");
    }
    DB.demoStep = 2;
  }
  else if (currentStep.autoAction === "approveCementShortage") {
    const req = DB.requests.find(r => r.material_id === "mat-1" && r.status === "Partially Issued - Waiting for Approval");
    if (req) {
      const check = DB.storeChecks.find(c => c.material_request_id === req.id);
      const shortage = check ? check.shortage_quantity : 60;
      
      // Record approval
      DB.approvals.push({
        id: "appr-" + Date.now(),
        material_request_id: req.id,
        project_manager_id: currentUser.id,
        shortage_quantity: shortage,
        approved_quantity: shortage,
        approval_status: "Approved",
        approval_comment: "Shortage approved for immediate procurement.",
        approved_at: new Date().toISOString()
      });
      
      req.status = "Approved for Procurement";
      req.updated_at = new Date().toISOString();
      
      addNotification("Shortage Approved", "Project Manager Anil approved 60 kg cement shortage for procurement.", "success");
    }
    DB.demoStep = 3;
  }
  else if (currentStep.autoAction === "createCementPO") {
    const req = DB.requests.find(r => r.material_id === "mat-1" && r.status === "Approved for Procurement");
    if (req) {
      // Create procurement PO records
      const poNum = "PO-2026-1002";
      DB.procurement.push({
        id: "proc-" + Date.now(),
        material_request_id: req.id,
        procurement_user_id: currentUser.id,
        approved_quantity: 60,
        vendor_id: "ven-1", // Deccan Cements
        quote_amount: 18000, // 60 * 300
        selected_quote_amount: 18000,
        po_number: poNum,
        expected_delivery_date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // 2 days from now
        procurement_status: "PO Created",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
      
      req.status = "PO Created";
      req.updated_at = new Date().toISOString();
      
      addNotification("Purchase Order Created", "Procurement created PO-2026-1002 for 60 kg cement from Deccan Cement Corp.", "success");
    }
    DB.demoStep = 4;
  }
  else if (currentStep.autoAction === "dispatchCementPO") {
    const req = DB.requests.find(r => r.material_id === "mat-1" && r.status === "PO Created");
    if (req) {
      const proc = DB.procurement.find(p => p.material_request_id === req.id);
      if (proc) {
        proc.procurement_status = "Dispatched";
        proc.updated_at = new Date().toISOString();
      }
      req.status = "Dispatched";
      req.updated_at = new Date().toISOString();
      
      addNotification("Material Dispatched", "Deccan Cement dispatched 60 kg cement. Delivery en route.", "success");
    }
    DB.demoStep = 5;
  }
  else if (currentStep.autoAction === "receiveCementDelivery") {
    const req = DB.requests.find(r => r.material_id === "mat-1" && r.status === "Dispatched");
    if (req) {
      const proc = DB.procurement.find(p => p.material_request_id === req.id);
      const deliveryQty = 60;
      
      // Record Good Receipt
      DB.goodsReceipts.push({
        id: "grn-" + Date.now(),
        procurement_record_id: proc ? proc.id : "proc-1",
        material_request_id: req.id,
        received_by_store_manager_id: currentUser.id,
        delivered_quantity: deliveryQty,
        accepted_quantity: deliveryQty,
        rejected_quantity: 0,
        challan_number: "CH-DEC-5591",
        challan_photo_url: "challan_cement_60kg.png",
        received_date: new Date().toISOString().split('T')[0],
        quality_status: "Accepted",
        comments: "Full 60 kg cement received in perfect condition."
      });
      
      // Update inventory stock
      const inv = DB.inventory.find(i => i.material_id === "mat-1" && i.site_id === req.site_id);
      const beforeQty = inv ? inv.available_quantity : 0;
      if (inv) {
        inv.available_quantity += deliveryQty;
        inv.last_updated = new Date().toISOString();
      }
      
      // Record ledger entry
      DB.ledger.push({
        id: "led-" + Date.now(),
        site_id: req.site_id,
        material_id: req.material_id,
        transaction_type: "INWARD",
        quantity: deliveryQty,
        reference_type: "RETURN", // Or goods received
        reference_id: req.id,
        before_quantity: beforeQty,
        after_quantity: beforeQty + deliveryQty,
        created_by_user_id: currentUser.id,
        created_at: new Date().toISOString()
      });
      
      req.status = "Goods Received";
      req.updated_at = new Date().toISOString();
      
      addNotification("Material Received", "Store Manager Suresh received 60 kg cement. Store inventory updated.", "success");
    }
    DB.demoStep = 6;
  }
  else if (currentStep.autoAction === "matchCementInvoice") {
    const req = DB.requests.find(r => r.material_id === "mat-1" && r.status === "Goods Received");
    if (req) {
      const proc = DB.procurement.find(p => p.material_request_id === req.id);
      
      // Record Invoice
      DB.invoices.push({
        id: "inv-rec-" + Date.now(),
        procurement_record_id: proc ? proc.id : "",
        invoice_number: "INV-DEC-10023",
        invoice_date: new Date().toISOString().split('T')[0],
        invoice_amount: 18000,
        matched_status: "Matched",
        payment_status: "Payment Processed",
        finance_comment: "PO, GRN, and Invoice items matched successfully. Payment disbursed.",
        created_at: new Date().toISOString()
      });
      
      req.status = "Completed";
      req.updated_at = new Date().toISOString();
      
      addNotification("Invoice Paid", "Finance processed invoice matching for Deccan Cement. Request Completed.", "success");
    }
    DB.demoStep = 7;
  }
  else if (currentStep.autoAction === "viewDirectorDashboard") {
    activeScreen = "dashboard";
    addNotification("Cement Scenario Complete!", "SiteSupply Cement Scenario successfully processed from Request to Payments.", "success");
    DB.demoStep = 0; // Restart loop
  }
  
  saveDB();
  renderApp();
}

function skipDemoScenario() {
  DB.demoStep = 0;
  saveDB();
  renderApp();
}

// ----------------------------------------------------
// 6. Controller Functions for Core Workflow
// ----------------------------------------------------
function handleUserLogin(email, password) {
  const user = DB.users.find(u => u.email.toLowerCase() === email.toLowerCase().trim() && u.password === password);
  if (user) {
    currentUser = user;
    activeScreen = "dashboard";
    addNotification("Login Successful", `Welcome back, ${user.full_name}!`, "success");
    saveDB();
    renderApp();
    return true;
  }
  return false;
}

function handleUserSignup(name, email, phone, password, role, projectSite) {
  // Validate duplicate
  if (DB.users.some(u => u.email.toLowerCase() === email.toLowerCase().trim())) {
    return { success: false, message: "Email already registered." };
  }
  
  let assignedProj = "";
  let assignedSite = "";
  if (projectSite === "site-1") {
    assignedProj = "proj-1";
    assignedSite = "site-1";
  }
  
  const newUser = {
    id: "user-" + Date.now(),
    full_name: name,
    email: email.toLowerCase().trim(),
    phone,
    password,
    role,
    assigned_project_id: assignedProj,
    assigned_site_id: assignedSite,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  
  DB.users.push(newUser);
  currentUser = newUser;
  activeScreen = "dashboard";
  addNotification("Signup Successful", `Account created as ${role}.`, "success");
  saveDB();
  renderApp();
  return { success: true };
}

// Submit a request from Site Engineer
function createMaterialRequest(projectId, siteId, materialId, quantity, reqDate, priority, reason) {
  // Check for duplicate warning check first
  const today = new Date().toISOString().split('T')[0];
  const duplicate = DB.requests.find(r => 
    r.site_id === siteId && 
    r.material_id === materialId && 
    r.created_at.startsWith(today) &&
    r.status !== "Cancelled"
  );
  
  if (duplicate && !pendingRequestData) {
    // Stash parameters and trigger warning modal
    pendingRequestData = { projectId, siteId, materialId, quantity, reqDate, priority, reason };
    openModal("duplicate-warning-modal");
    return { duplicate: true };
  }
  
  // Clear stash
  pendingRequestData = null;
  closeModal("duplicate-warning-modal");
  
  const material = DB.materials.find(m => m.id === materialId);
  const code = material ? material.material_code : "MAT";
  const num = "REQ-2026-" + String(DB.requests.length + 2).padStart(4, "0");
  
  const newReq = {
    id: "req-" + Date.now(),
    request_number: num,
    requested_by_user_id: currentUser.id,
    project_id: projectId,
    site_id: siteId,
    material_id: materialId,
    requested_quantity: parseFloat(quantity),
    unit: material ? material.unit : "units",
    required_date: reqDate,
    priority,
    reason,
    status: "Pending Store Check",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  
  DB.requests.unshift(newReq);
  saveDB();
  addNotification("Request Created", `Material request ${num} submitted for store check.`, "success");
  return { success: true };
}

// Store manager stock check decision
function processStoreCheck(requestId, issuedQuantity, storeComment) {
  const req = DB.requests.find(r => r.id === requestId);
  if (!req) return;
  
  const issueQty = parseFloat(issuedQuantity);
  const requestedQty = req.requested_quantity;
  const shortageQty = requestedQty - issueQty;
  
  const inv = DB.inventory.find(i => i.material_id === req.material_id && i.site_id === req.site_id);
  const beforeQty = inv ? inv.available_quantity : 0;
  
  // 1. Update inventory stock
  if (inv) {
    inv.available_quantity = Math.max(0, inv.available_quantity - issueQty);
    inv.last_updated = new Date().toISOString();
  }
  
  // 2. Record check logs
  const check = {
    id: "check-" + Date.now(),
    material_request_id: req.id,
    store_manager_id: currentUser.id,
    available_quantity_at_check: beforeQty,
    issued_quantity: issueQty,
    shortage_quantity: shortageQty,
    store_comment: storeComment,
    checked_at: new Date().toISOString()
  };
  DB.storeChecks.push(check);
  
  // 3. Record transaction ledger if materials issued
  if (issueQty > 0) {
    DB.ledger.push({
      id: "led-" + Date.now(),
      site_id: req.site_id,
      material_id: req.material_id,
      transaction_type: "OUTWARD",
      quantity: issueQty,
      reference_type: "ISSUE_TO_SITE",
      reference_id: req.id,
      before_quantity: beforeQty,
      after_quantity: beforeQty - issueQty,
      created_by_user_id: currentUser.id,
      created_at: new Date().toISOString()
    });
  }
  
  // 4. Update request status based on business logic
  if (shortageQty <= 0) {
    req.status = "Fulfilled from Store";
  } else if (issueQty > 0) {
    req.status = "Partially Issued - Waiting for Approval";
  } else {
    req.status = "No Stock - Waiting for Approval";
  }
  
  req.updated_at = new Date().toISOString();
  saveDB();
  addNotification("Stock Check Handled", `Checked request ${req.request_number}. Shortage is ${shortageQty} ${req.unit}.`, "success");
}

// Store manager rejects request
function rejectRequestByStore(requestId, reason) {
  const req = DB.requests.find(r => r.id === requestId);
  if (!req) return;
  
  req.status = "Rejected by Store";
  req.updated_at = new Date().toISOString();
  
  const check = {
    id: "check-" + Date.now(),
    material_request_id: req.id,
    store_manager_id: currentUser.id,
    available_quantity_at_check: 0,
    issued_quantity: 0,
    shortage_quantity: 0,
    store_comment: "REJECTED: " + reason,
    checked_at: new Date().toISOString()
  };
  DB.storeChecks.push(check);
  
  saveDB();
  addNotification("Request Rejected", `Request ${req.request_number} rejected by store.`, "warning");
}

// Project Manager approves or modifies shortage
function approveShortageRequest(requestId, approvedQty, approvalStatus, comment) {
  const req = DB.requests.find(r => r.id === requestId);
  if (!req) return;
  
  const check = DB.storeChecks.find(c => c.material_request_id === req.id);
  const shortage = check ? check.shortage_quantity : req.requested_quantity;
  const approved = parseFloat(approvedQty);
  
  // Record approval entry
  DB.approvals.push({
    id: "appr-" + Date.now(),
    material_request_id: req.id,
    project_manager_id: currentUser.id,
    shortage_quantity: shortage,
    approved_quantity: approved,
    approval_status: approvalStatus,
    approval_comment: comment,
    approved_at: new Date().toISOString()
  });
  
  if (approvalStatus === "Approved") {
    req.status = (approved === shortage) ? "Approved for Procurement" : "Partially Approved for Procurement";
  } else {
    req.status = "Rejected by Project Manager";
  }
  
  req.updated_at = new Date().toISOString();
  saveDB();
  addNotification("Approval Decision", `Request ${req.request_number} marked as ${req.status}.`, "success");
}

// Procurement creates PO
function createPurchaseOrder(requestId, approvedQty, vendorId, quoteAmt, poNumber, expectedDate) {
  const req = DB.requests.find(r => r.id === requestId);
  if (!req) return;
  
  DB.procurement.push({
    id: "proc-" + Date.now(),
    material_request_id: req.id,
    procurement_user_id: currentUser.id,
    approved_quantity: parseFloat(approvedQty),
    vendor_id: vendorId,
    quote_amount: parseFloat(quoteAmt),
    selected_quote_amount: parseFloat(quoteAmt),
    po_number: poNumber,
    expected_delivery_date: expectedDate,
    procurement_status: "PO Created",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  });
  
  req.status = "PO Created";
  req.updated_at = new Date().toISOString();
  saveDB();
  addNotification("PO Generated", `PO ${poNumber} created for request ${req.request_number}.`, "success");
}

// Procurement dispatches/updates PO status
function updateProcurementStatus(recordId, status) {
  const proc = DB.procurement.find(p => p.id === recordId);
  if (!proc) return;
  
  proc.procurement_status = status;
  proc.updated_at = new Date().toISOString();
  
  const req = DB.requests.find(r => r.id === proc.material_request_id);
  if (req) {
    req.status = status;
    req.updated_at = new Date().toISOString();
  }
  
  saveDB();
  addNotification("PO Status Updated", `Procurement order ${proc.po_number} marked as ${status}.`, "success");
}

// Store manager receives delivered items
function processGoodsReceived(requestId, challanNo, delQty, acceptQty, qualityStatus, comment) {
  const req = DB.requests.find(r => r.id === requestId);
  if (!req) return;
  
  const proc = DB.procurement.find(p => p.material_request_id === req.id);
  const delivered = parseFloat(delQty);
  const accepted = parseFloat(acceptQty);
  const rejected = delivered - accepted;
  
  // Record Receipt
  DB.goodsReceipts.push({
    id: "grn-" + Date.now(),
    procurement_record_id: proc ? proc.id : "",
    material_request_id: req.id,
    received_by_store_manager_id: currentUser.id,
    delivered_quantity: delivered,
    accepted_quantity: accepted,
    rejected_quantity: rejected,
    challan_number: challanNo,
    challan_photo_url: "challan_" + challanNo + ".png",
    received_date: new Date().toISOString().split('T')[0],
    quality_status: qualityStatus,
    comments: comment
  });
  
  // Update stock with accepted quantity
  const inv = DB.inventory.find(i => i.material_id === req.material_id && i.site_id === req.site_id);
  const beforeQty = inv ? inv.available_quantity : 0;
  if (inv) {
    inv.available_quantity += accepted;
    inv.last_updated = new Date().toISOString();
  }
  
  // Inward Ledger
  DB.ledger.push({
    id: "led-" + Date.now(),
    site_id: req.site_id,
    material_id: req.material_id,
    transaction_type: "INWARD",
    quantity: accepted,
    reference_type: "RETURN",
    reference_id: req.id,
    before_quantity: beforeQty,
    after_quantity: beforeQty + accepted,
    created_by_user_id: currentUser.id,
    created_at: new Date().toISOString()
  });
  
  // Partial vs Full Delivery checking
  const orderedQty = proc ? proc.approved_quantity : req.requested_quantity;
  if (accepted >= orderedQty) {
    req.status = "Goods Received";
  } else {
    req.status = "Partially Delivered";
  }
  
  req.updated_at = new Date().toISOString();
  saveDB();
  addNotification("Goods Received", `Received ${accepted} ${req.unit} cement. Challan no ${challanNo} logged.`, "success");
}

// Finance invoice check
function processInvoiceMatching(recordId, invoiceNo, invoiceDate, invoiceAmt, matchedStatus, paymentStatus, comment) {
  const proc = DB.procurement.find(p => p.id === recordId);
  if (!proc) return;
  
  DB.invoices.push({
    id: "inv-" + Date.now(),
    procurement_record_id: proc.id,
    invoice_number: invoiceNo,
    invoice_date: invoiceDate,
    invoice_amount: parseFloat(invoiceAmt),
    matched_status: matchedStatus,
    payment_status: paymentStatus,
    finance_comment: comment,
    created_at: new Date().toISOString()
  });
  
  const req = DB.requests.find(r => r.id === proc.material_request_id);
  if (req) {
    if (paymentStatus === "Payment Processed") {
      req.status = "Completed";
    } else {
      req.status = matchedStatus === "Mismatch Found" ? "Payment Pending" : "Invoice Pending";
    }
    req.updated_at = new Date().toISOString();
  }
  
  saveDB();
  addNotification("Invoice Updated", `Invoice ${invoiceNo} matching processed: ${matchedStatus}.`, "success");
}

// ----------------------------------------------------
// 7. Modals Engine
// ----------------------------------------------------
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add("open");
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove("open");
  }
}

// Helper to get matching request properties
function getRequestInfoHtml(req) {
  const material = DB.materials.find(m => m.id === req.material_id);
  const site = DB.sites.find(s => s.id === req.site_id);
  const requester = DB.users.find(u => u.id === req.requested_by_user_id);
  
  return `
    <div class="details-grid">
      <div class="details-item">
        <div class="details-label">Req Code</div>
        <div class="details-value">${req.request_number}</div>
      </div>
      <div class="details-item">
        <div class="details-label">Requester</div>
        <div class="details-value">${requester ? requester.full_name : "Unknown"}</div>
      </div>
      <div class="details-item">
        <div class="details-label">Material Needed</div>
        <div class="details-value">${material ? material.material_name : "Unknown"}</div>
      </div>
      <div class="details-item">
        <div class="details-label">Quantity</div>
        <div class="details-value">${req.requested_quantity} ${req.unit}</div>
      </div>
      <div class="details-item">
        <div class="details-label">Project / Site</div>
        <div class="details-value">${site ? site.site_name : "Unknown"}</div>
      </div>
      <div class="details-item">
        <div class="details-label">Status</div>
        <div class="details-value">${req.status}</div>
      </div>
    </div>
    <div style="margin-top: 10px; font-size: 13px; color: var(--text-subtitle);">
      <strong>Reason:</strong> ${req.reason}
    </div>
  `;
}

// ----------------------------------------------------
// 8. Renderer Functions
// ----------------------------------------------------
function renderApp() {
  const body = document.body;
  
  // Render login screen if no user logged in
  if (!currentUser) {
    renderLoginScreen();
    return;
  }
  
  // Regular App Dashboard shell
  body.innerHTML = `
    <div class="app-container">
      <!-- Header -->
      <header class="app-header">
        <div class="brand-section">
          <div class="brand-logo">R</div>
          <div>
            <h1 class="brand-name">RVR Projects</h1>
            <p class="brand-subtitle">SiteSupply AI Platform</p>
          </div>
        </div>
        
        <!-- Live Role Switcher (Spec 6) -->
        <div class="role-switcher-container">
          <span class="switcher-label">Role Switcher:</span>
          ${DB.users.map(u => `
            <button class="role-btn ${u.id === currentUser.id ? 'active' : ''}" onclick="switchRole('${u.id}')">
              ${u.full_name.split(' ')[0]} (${u.role.split(' ')[0]})
            </button>
          `).join('')}
        </div>
        
        <!-- User Account Display -->
        <div class="user-profile-widget">
          <div class="user-info">
            <div class="user-name">${currentUser.full_name}</div>
            <span class="user-role-badge">${currentUser.role}</span>
          </div>
          <div class="user-avatar">${currentUser.full_name.charAt(0)}</div>
          <button class="action-btn-secondary" style="padding: 6px 12px; margin-left: 8px;" onclick="logoutUser()">Logout</button>
        </div>
      </header>
      
      <!-- Navigation Sidebar -->
      <aside class="app-sidebar">
        <div class="sidebar-menu">
          <div class="menu-section-title">Navigation</div>
          <a class="menu-item ${activeScreen === 'dashboard' ? 'active' : ''}" onclick="navigateTo('dashboard')">
            <span class="menu-icon">📊</span> Dashboard
          </a>
          
          ${getRoleSidebarMenuItems()}
          
          <div class="menu-section-title">General</div>
          <a class="menu-item ${activeScreen === 'notifications' ? 'active' : ''}" onclick="navigateTo('notifications')">
            <span class="menu-icon">🔔</span> Notifications
            ${DB.notifications.filter(n => !n.is_read).length > 0 ? `<span style="background-color: var(--color-rejected); color: white; border-radius: 50%; width: 18px; height: 18px; display: inline-flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; margin-left: auto;">${DB.notifications.filter(n => !n.is_read).length}</span>` : ''}
          </a>
        </div>
        
        <!-- Interactive Cement Scenario Widget Panel -->
        <div class="demo-tour-panel">
          <div class="demo-title">
            <span>🚀</span> Guided Cement Scenario
          </div>
          <div class="demo-step-text">
            <strong>Step ${DB.demoStep + 1} of ${CEMENT_DEMO_STEPS.length}:</strong><br>
            ${CEMENT_DEMO_STEPS[DB.demoStep].description}
          </div>
          <div class="demo-actions">
            <button class="demo-btn" onclick="runAutoDemoAction()">
              <span>Run Auto Step</span>
              <span>⚡</span>
            </button>
            <button class="demo-btn-secondary" onclick="skipDemoScenario()">Restart Tour</button>
          </div>
        </div>
      </aside>
      
      <!-- Main Content Area -->
      <main class="app-main">
        ${renderActiveScreen()}
      </main>
    </div>
    
    <!-- Modals Overlay Mount -->
    <div id="toast-container" class="toast-container"></div>
    <div id="modal-container"></div>
  `;
  
  // Render Dynamic Modals based on active actions
  renderModalsTemplates();
}

function switchRole(userId) {
  const user = DB.users.find(u => u.id === userId);
  if (user) {
    currentUser = user;
    activeScreen = "dashboard";
    addNotification("Logged In", `Viewing as ${user.full_name} (${user.role}).`, "info");
    saveDB();
    renderApp();
  }
}

function logoutUser() {
  currentUser = null;
  saveDB();
  renderApp();
}

function navigateTo(screen) {
  activeScreen = screen;
  renderApp();
}

// Role specific menu options
function getRoleSidebarMenuItems() {
  const role = currentUser.role;
  let items = "";
  
  if (role === "Site Engineer") {
    items += `
      <a class="menu-item ${activeScreen === 'create-request' ? 'active' : ''}" onclick="navigateTo('create-request')">
        <span class="menu-icon">➕</span> Create Request
      </a>
      <a class="menu-item ${activeScreen === 'my-requests' ? 'active' : ''}" onclick="navigateTo('my-requests')">
        <span class="menu-icon">📋</span> My Requests
      </a>
    `;
  } 
  else if (role === "Store Manager") {
    items += `
      <a class="menu-item ${activeScreen === 'pending-checks' ? 'active' : ''}" onclick="navigateTo('pending-checks')">
        <span class="menu-icon">🔍</span> Pending Checks
      </a>
      <a class="menu-item ${activeScreen === 'inventory' ? 'active' : ''}" onclick="navigateTo('inventory')">
        <span class="menu-icon">📦</span> Inventory List
      </a>
      <a class="menu-item ${activeScreen === 'issue-material' ? 'active' : ''}" onclick="navigateTo('issue-material')">
        <span class="menu-icon">📤</span> Issue Material
      </a>
      <a class="menu-item ${activeScreen === 'receive-material' ? 'active' : ''}" onclick="navigateTo('receive-material')">
        <span class="menu-icon">📥</span> Receive Material
      </a>
    `;
  }
  else if (role === "Project Manager") {
    items += `
      <a class="menu-item ${activeScreen === 'approval-queue' ? 'active' : ''}" onclick="navigateTo('approval-queue')">
        <span class="menu-icon">📂</span> Approval Queue
      </a>
      <a class="menu-item ${activeScreen === 'approved-list' ? 'active' : ''}" onclick="navigateTo('approved-list')">
        <span class="menu-icon">✅</span> Approved Requests
      </a>
    `;
  }
  else if (role === "Procurement Team") {
    items += `
      <a class="menu-item ${activeScreen === 'procurement-approved' ? 'active' : ''}" onclick="navigateTo('procurement-approved')">
        <span class="menu-icon">🛒</span> Approved Requests
      </a>
      <a class="menu-item ${activeScreen === 'purchase-orders' ? 'active' : ''}" onclick="navigateTo('purchase-orders')">
        <span class="menu-icon">📄</span> Purchase Orders
      </a>
      <a class="menu-item ${activeScreen === 'delivery-tracking' ? 'active' : ''}" onclick="navigateTo('delivery-tracking')">
        <span class="menu-icon">🚚</span> Delivery Tracking
      </a>
    `;
  }
  else if (role === "Finance Team") {
    items += `
      <a class="menu-item ${activeScreen === 'invoice-matching' ? 'active' : ''}" onclick="navigateTo('invoice-matching')">
        <span class="menu-icon">⚖️</span> Invoice Matching
      </a>
    `;
  }
  else if (role === "Director/Admin") {
    items += `
      <a class="menu-item ${activeScreen === 'all-requests' ? 'active' : ''}" onclick="navigateTo('all-requests')">
        <span class="menu-icon">📂</span> All Requests
      </a>
      <a class="menu-item ${activeScreen === 'user-management' ? 'active' : ''}" onclick="navigateTo('user-management')">
        <span class="menu-icon">👥</span> User Management
      </a>
      <a class="menu-item ${activeScreen === 'material-master' ? 'active' : ''}" onclick="navigateTo('material-master')">
        <span class="menu-icon">🧱</span> Material Master
      </a>
      <a class="menu-item ${activeScreen === 'reports' ? 'active' : ''}" onclick="navigateTo('reports')">
        <span class="menu-icon">📈</span> Reports Section
      </a>
    `;
  }
  
  return items;
}

// ----------------------------------------------------
// 9. Login/Signup Rendering (First Screen Constraint)
// ----------------------------------------------------
function renderLoginScreen() {
  const container = document.body;
  container.innerHTML = `
    <div class="auth-container">
      <div class="auth-card" id="login-panel">
        <div class="auth-header">
          <div class="brand-logo" style="width: 50px; height: 50px; font-size: 24px; margin: 0 auto 12px;">R</div>
          <h2 class="auth-title">SiteSupply Portal</h2>
          <p class="auth-subtitle">Internal RVR Projects System Login</p>
        </div>
        
        <form onsubmit="event.preventDefault(); submitLogin()">
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" id="login-email" class="form-control" placeholder="e.g. site@rvr.com" required value="site@rvr.com">
          </div>
          <div class="form-group">
            <label class="form-label">Password</label>
            <input type="password" id="login-password" class="form-control" placeholder="••••••••" required value="password123">
          </div>
          <button type="submit" class="action-btn" style="width: 100%; justify-content: center; margin-top: 10px; padding: 12px;">Sign In</button>
        </form>
        
        <div style="text-align: center; margin-top: 20px; font-size: 13px; color: var(--text-muted);">
          Don't have an account? <a href="#" style="color: var(--border-focus); font-weight: 600; text-decoration: none;" onclick="toggleAuthPanel(true)">Register here</a>
        </div>
      </div>
      
      <div class="auth-card" id="signup-panel" style="display: none;">
        <div class="auth-header">
          <div class="brand-logo" style="width: 50px; height: 50px; font-size: 24px; margin: 0 auto 12px;">R</div>
          <h2 class="auth-title">Create Account</h2>
          <p class="auth-subtitle">Register for SiteSupply Access</p>
        </div>
        
        <form onsubmit="event.preventDefault(); submitSignup()">
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input type="text" id="signup-name" class="form-control" placeholder="e.g. Ram Kumar" required>
          </div>
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" id="signup-email" class="form-control" placeholder="e.g. ram@rvr.com" required>
          </div>
          <div class="form-group">
            <label class="form-label">Phone Number</label>
            <input type="text" id="signup-phone" class="form-control" placeholder="e.g. 9876543210" required>
          </div>
          <div class="form-group">
            <label class="form-label">Role Category</label>
            <select id="signup-role" class="form-control" required>
              <option value="Site Engineer">Site Engineer</option>
              <option value="Store Manager">Store Manager</option>
              <option value="Project Manager">Project Manager</option>
              <option value="Procurement Team">Procurement Team</option>
              <option value="Finance Team">Finance Team</option>
              <option value="Director/Admin">Director/Admin</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Assigned Site</label>
            <select id="signup-site" class="form-control">
              <option value="site-1">Gachibowli Highrise (Hyderabad)</option>
              <option value="none">None (Office Role)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Password</label>
            <input type="password" id="signup-password" class="form-control" placeholder="••••••••" required>
          </div>
          <button type="submit" class="action-btn" style="width: 100%; justify-content: center; margin-top: 10px; padding: 12px;">Sign Up</button>
        </form>
        
        <div style="text-align: center; margin-top: 20px; font-size: 13px; color: var(--text-muted);">
          Already registered? <a href="#" style="color: var(--border-focus); font-weight: 600; text-decoration: none;" onclick="toggleAuthPanel(false)">Log in here</a>
        </div>
      </div>
    </div>
  `;
}

function toggleAuthPanel(showSignup) {
  document.getElementById("login-panel").style.display = showSignup ? "none" : "block";
  document.getElementById("signup-panel").style.display = showSignup ? "block" : "none";
}

function submitLogin() {
  const e = document.getElementById("login-email").value;
  const p = document.getElementById("login-password").value;
  if (!handleUserLogin(e, p)) {
    alert("Invalid email credentials or password!");
  }
}

function submitSignup() {
  const n = document.getElementById("signup-name").value;
  const e = document.getElementById("signup-email").value;
  const ph = document.getElementById("signup-phone").value;
  const r = document.getElementById("signup-role").value;
  const s = document.getElementById("signup-site").value;
  const p = document.getElementById("signup-password").value;
  
  const res = handleUserSignup(n, e, ph, p, r, s);
  if (!res.success) {
    alert(res.message);
  }
}

// ----------------------------------------------------
// 10. Dashboard Visual Screen Routing & Compilation
// ----------------------------------------------------
function renderActiveScreen() {
  // Direct screens rendering
  if (activeScreen === "dashboard") return renderRoleDashboard();
  if (activeScreen === "notifications") return renderNotificationsScreen();
  if (activeScreen === "create-request") return renderCreateRequestScreen();
  if (activeScreen === "my-requests") return renderMyRequestsScreen();
  
  // Store manager screens
  if (activeScreen === "pending-checks") return renderPendingChecksScreen();
  if (activeScreen === "inventory") return renderInventoryScreen();
  if (activeScreen === "issue-material") return renderIssueMaterialScreen();
  if (activeScreen === "receive-material") return renderReceiveMaterialScreen();
  
  // PM screens
  if (activeScreen === "approval-queue") return renderPMApprovalQueue();
  if (activeScreen === "approved-list") return renderPMApprovedList();
  
  // Procurement screens
  if (activeScreen === "procurement-approved") return renderProcurementApproved();
  if (activeScreen === "purchase-orders") return renderPurchaseOrders();
  if (activeScreen === "delivery-tracking") return renderDeliveryTracking();
  
  // Finance
  if (activeScreen === "invoice-matching") return renderInvoiceMatching();
  
  // Director screens
  if (activeScreen === "all-requests") return renderAllRequests();
  if (activeScreen === "user-management") return renderUserManagement();
  if (activeScreen === "material-master") return renderMaterialMaster();
  if (activeScreen === "reports") return renderReportsScreen();
  
  return `<div>Screen ${activeScreen} not found.</div>`;
}

// ----------------------------------------------------
// 11. Role Specific Screens Implementations
// ----------------------------------------------------

// Dashboards Hub
function renderRoleDashboard() {
  const role = currentUser.role;
  
  if (role === "Site Engineer") {
    // Stat cards counting
    const myReqs = DB.requests.filter(r => r.requested_by_user_id === currentUser.id);
    const pendingStore = myReqs.filter(r => r.status === "Pending Store Check").length;
    const partial = myReqs.filter(r => r.status === "Partially Issued - Waiting for Approval").length;
    const waitingPM = myReqs.filter(r => r.status === "Waiting for Project Manager Approval" || r.status.includes("Waiting for Approval")).length;
    const proc = myReqs.filter(r => ["Approved for Procurement", "Partially Approved for Procurement", "PO Created", "Dispatched", "Partially Delivered"].includes(r.status)).length;
    const completed = myReqs.filter(r => r.status === "Completed" || r.status === "Fulfilled from Store").length;
    const rejected = myReqs.filter(r => r.status.includes("Rejected")).length;
    
    return `
      <div class="page-header">
        <div>
          <h2 class="page-title">Engineer Workspace</h2>
          <p class="page-subtitle">Site material demand log for Gachibowli Highrise</p>
        </div>
        <button class="action-btn" onclick="navigateTo('create-request')">➕ Create Demand Request</button>
      </div>
      
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">My Demands</span>
            <div class="stat-icon">📋</div>
          </div>
          <div class="stat-value">${myReqs.length}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Pending Store Check</span>
            <div class="stat-icon" style="color: var(--color-pending);">🔍</div>
          </div>
          <div class="stat-value" style="color: var(--color-pending);">${pendingStore}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Awaiting Approval</span>
            <div class="stat-icon" style="color: var(--color-warning);">⏳</div>
          </div>
          <div class="stat-value" style="color: var(--color-warning);">${waitingPM + partial}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title font-bold">In Procurement</span>
            <div class="stat-icon" style="color: var(--color-inprogress);">🛒</div>
          </div>
          <div class="stat-value" style="color: var(--color-inprogress);">${proc}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Fulfilled</span>
            <div class="stat-icon" style="color: var(--color-approved);">✓</div>
          </div>
          <div class="stat-value" style="color: var(--color-approved);">${completed}</div>
        </div>
      </div>
      
      <div class="dashboard-panel">
        <div class="panel-title">My Recent Demand Requests</div>
        ${renderRequestsTable(myReqs.slice(0, 5))}
      </div>
    `;
  }
  
  if (role === "Store Manager") {
    const pendingChecks = DB.requests.filter(r => r.status === "Pending Store Check").length;
    const lowStock = checkLowStockCount();
    const today = new Date().toISOString().split('T')[0];
    const issuedToday = DB.ledger.filter(l => l.transaction_type === "OUTWARD" && l.created_at.startsWith(today)).length;
    const receivedToday = DB.ledger.filter(l => l.transaction_type === "INWARD" && l.created_at.startsWith(today)).length;
    
    return `
      <div class="page-header">
        <div>
          <h2 class="page-title">Store Logistics Hub</h2>
          <p class="page-subtitle">Site inventory and request processing controls</p>
        </div>
      </div>
      
      ${lowStock > 0 ? `
        <div class="low-stock-bar">
          <span>⚠️ Warning: ${lowStock} inventory items have fallen below the Minimum Stock Level!</span>
          <button class="action-btn-secondary" style="padding: 4px 10px; font-size: 11px; background-color: rgba(239, 68, 68, 0.2); border: none; color: white;" onclick="navigateTo('inventory')">Review Stock</button>
        </div>
      ` : ''}
      
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Pending Stock Checks</span>
            <div class="stat-icon" style="color: var(--color-pending);">🔍</div>
          </div>
          <div class="stat-value" style="color: var(--color-pending);">${pendingChecks}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Low Stock Items</span>
            <div class="stat-icon" style="color: var(--color-rejected);">⚠️</div>
          </div>
          <div class="stat-value" style="color: var(--color-rejected);">${lowStock}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Issued Today</span>
            <div class="stat-icon">📤</div>
          </div>
          <div class="stat-value">${issuedToday}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Received Today</span>
            <div class="stat-icon" style="color: var(--color-approved);">📥</div>
          </div>
          <div class="stat-value" style="color: var(--color-approved);">${receivedToday}</div>
        </div>
      </div>
      
      <div class="dashboard-sections">
        <div class="dashboard-panel">
          <div class="panel-title">Waiting For Stock Check</div>
          ${renderRequestsTable(DB.requests.filter(r => r.status === "Pending Store Check"))}
        </div>
        <div class="dashboard-panel">
          <div class="panel-title">Inventory Overview</div>
          ${renderMiniInventoryList()}
        </div>
      </div>
    `;
  }
  
  if (role === "Project Manager") {
    const queue = DB.requests.filter(r => ["Partially Issued - Waiting for Approval", "No Stock - Waiting for Approval"].includes(r.status));
    const approved = DB.approvals.filter(a => a.approval_status === "Approved").length;
    const rejected = DB.approvals.filter(a => a.approval_status === "Rejected").length;
    const urgent = DB.requests.filter(r => r.priority === "Urgent" && ["Partially Issued - Waiting for Approval", "No Stock - Waiting for Approval"].includes(r.status)).length;
    
    return `
      <div class="page-header">
        <div>
          <h2 class="page-title">Project Manager Dashboard</h2>
          <p class="page-subtitle">Shortage purchase approvals and site logs</p>
        </div>
      </div>
      
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Approval Queue</span>
            <div class="stat-icon" style="color: var(--color-pending);">📂</div>
          </div>
          <div class="stat-value" style="color: var(--color-pending);">${queue.length}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Urgent Tasks</span>
            <div class="stat-icon" style="color: var(--color-rejected);">🔥</div>
          </div>
          <div class="stat-value" style="color: var(--color-rejected);">${urgent}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Approved this Session</span>
            <div class="stat-icon" style="color: var(--color-approved);">✓</div>
          </div>
          <div class="stat-value" style="color: var(--color-approved);">${approved}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Rejected</span>
            <div class="stat-icon" style="color: var(--color-rejected);">×</div>
          </div>
          <div class="stat-value">${rejected}</div>
        </div>
      </div>
      
      <div class="dashboard-panel">
        <div class="panel-title">Shortage Approvals Required</div>
        ${renderPMApprovalQueueTable(queue)}
      </div>
    `;
  }
  
  if (role === "Procurement Team") {
    const approved = DB.requests.filter(r => ["Approved for Procurement", "Partially Approved for Procurement"].includes(r.status));
    const quotes = DB.requests.filter(r => r.status === "Quote Requested" || r.status === "Quote Received").length;
    const pos = DB.procurement.length;
    const delayed = checkDelayedPO().length;
    
    return `
      <div class="page-header">
        <div>
          <h2 class="page-title">Procurement Portal</h2>
          <p class="page-subtitle">Vendor supply quotes and purchase order logistics</p>
        </div>
      </div>
      
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Awaiting Purchases</span>
            <div class="stat-icon" style="color: var(--color-pending);">🛒</div>
          </div>
          <div class="stat-value" style="color: var(--color-pending);">${approved.length}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Quotes Pending</span>
            <div class="stat-icon" style="color: var(--color-warning);">💬</div>
          </div>
          <div class="stat-value" style="color: var(--color-warning);">${quotes}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">POs Created</span>
            <div class="stat-icon">📄</div>
          </div>
          <div class="stat-value">${pos}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Delayed Deliveries</span>
            <div class="stat-icon" style="color: var(--color-rejected);">⏰</div>
          </div>
          <div class="stat-value" style="color: var(--color-rejected);">${delayed}</div>
        </div>
      </div>
      
      <div class="dashboard-sections">
        <div class="dashboard-panel">
          <div class="panel-title">Approved Purchase Requests</div>
          ${renderProcurementApprovedTable(approved)}
        </div>
        <div class="dashboard-panel">
          <div class="panel-title">Procurement Order Logs</div>
          ${renderMiniPOList()}
        </div>
      </div>
    `;
  }
  
  if (role === "Finance Team") {
    const matched = DB.invoices.filter(i => i.matched_status === "Matched").length;
    const mismatch = DB.invoices.filter(i => i.matched_status === "Mismatch Found").length;
    const payPending = DB.invoices.filter(i => i.payment_status === "Payment Pending").length;
    const completed = DB.invoices.filter(i => i.payment_status === "Payment Processed").length;
    
    return `
      <div class="page-header">
        <div>
          <h2 class="page-title">Finance Audit desk</h2>
          <p class="page-subtitle">PO, GRN matching & payment disbursements</p>
        </div>
      </div>
      
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Total Processed</span>
            <div class="stat-icon">⚖️</div>
          </div>
          <div class="stat-value">${DB.invoices.length}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Mismatches Found</span>
            <div class="stat-icon" style="color: var(--color-rejected);">⚠️</div>
          </div>
          <div class="stat-value" style="color: var(--color-rejected);">${mismatch}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Payments Pending</span>
            <div class="stat-icon" style="color: var(--color-warning);">⏳</div>
          </div>
          <div class="stat-value" style="color: var(--color-warning);">${payPending}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Processed Payments</span>
            <div class="stat-icon" style="color: var(--color-approved);">✓</div>
          </div>
          <div class="stat-value" style="color: var(--color-approved);">${completed}</div>
        </div>
      </div>
      
      <div class="dashboard-panel">
        <div class="panel-title">Purchase Invoices Matching Queue</div>
        ${renderFinanceMatchingTable()}
      </div>
    `;
  }
  
  if (role === "Director/Admin") {
    const totalRequests = DB.requests.length;
    const pendingChecks = DB.requests.filter(r => r.status === "Pending Store Check").length;
    const pendingApp = DB.requests.filter(r => ["Partially Issued - Waiting for Approval", "No Stock - Waiting for Approval"].includes(r.status)).length;
    const pendingProc = DB.requests.filter(r => ["Approved for Procurement", "Partially Approved for Procurement"].includes(r.status)).length;
    const lowStock = checkLowStockCount();
    
    return `
      <div class="page-header">
        <div>
          <h2 class="page-title">Executive Operations Control</h2>
          <p class="page-subtitle">SiteSupply business visibility and dashboard analytics</p>
        </div>
      </div>
      
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Total Active Requests</span>
            <div class="stat-icon">📁</div>
          </div>
          <div class="stat-value">${totalRequests}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Pending Store checks</span>
            <div class="stat-icon" style="color: var(--color-pending);">🔍</div>
          </div>
          <div class="stat-value" style="color: var(--color-pending);">${pendingChecks}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Pending Approvals</span>
            <div class="stat-icon" style="color: var(--color-warning);">⏳</div>
          </div>
          <div class="stat-value" style="color: var(--color-warning);">${pendingApp}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Pending Purchase</span>
            <div class="stat-icon" style="color: var(--color-inprogress);">🛒</div>
          </div>
          <div class="stat-value" style="color: var(--color-inprogress);">${pendingProc}</div>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-title">Low Stock items</span>
            <div class="stat-icon" style="color: var(--color-rejected);">⚠️</div>
          </div>
          <div class="stat-value" style="color: var(--color-rejected);">${lowStock}</div>
        </div>
      </div>
      
      <div class="dashboard-sections">
        <div class="dashboard-panel">
          <div class="panel-title">Global Requests Overview</div>
          ${renderRequestsTable(DB.requests)}
        </div>
        <div class="dashboard-panel">
          <div class="panel-title">Workflow Stage Chart</div>
          <div class="chart-container">
            ${renderDirectorOverviewSVGChart(pendingChecks, pendingApp, pendingProc)}
          </div>
        </div>
      </div>
    `;
  }
}

// ----------------------------------------------------
// 12. Helper Visual Widgets & Renderers
// ----------------------------------------------------

function renderRequestsTable(reqList) {
  if (reqList.length === 0) {
    return `<div style="padding: 20px; text-align: center; color: var(--text-muted);">No requests matching criteria.</div>`;
  }
  
  return `
    <div class="data-table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>REQ No</th>
            <th>Material</th>
            <th>Requested Qty</th>
            <th>Required Date</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Date Raised</th>
          </tr>
        </thead>
        <tbody>
          ${reqList.map(r => {
            const material = DB.materials.find(m => m.id === r.material_id);
            const statusClass = getStatusClass(r.status);
            return `
              <tr style="cursor: pointer;" onclick="openRequestDetailsModal('${r.id}')">
                <td style="font-weight: 700; color: #3B82F6;">${r.request_number}</td>
                <td>${material ? material.material_name : "Unknown"}</td>
                <td>${r.requested_quantity} ${r.unit}</td>
                <td>${r.required_date}</td>
                <td><span style="font-weight: 600; color: ${r.priority === 'Urgent' ? 'var(--color-rejected)' : r.priority === 'High' ? 'var(--color-pending)' : 'var(--text-main)'}">${r.priority}</span></td>
                <td><span class="badge badge-${statusClass}">${r.status}</span></td>
                <td>${new Date(r.created_at).toLocaleDateString()}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function getStatusClass(status) {
  if (status === "Draft") return "draft";
  if (status.includes("Pending") || status.includes("Waiting")) return "pending";
  if (status.includes("Approved") || status.includes("PO Created") || status === "Dispatched") return "inprogress";
  if (status === "Fulfilled from Store" || status === "Completed" || status === "Delivered" || status === "Goods Received") return "completed";
  if (status.includes("Rejected") || status === "Cancelled") return "rejected";
  return "draft";
}

function checkLowStockCount() {
  let lowCount = 0;
  DB.inventory.forEach(inv => {
    const mat = DB.materials.find(m => m.id === inv.material_id);
    if (mat && inv.available_quantity < mat.minimum_stock_level) {
      lowCount++;
    }
  });
  return lowCount;
}

function checkDelayedPO() {
  const today = new Date().toISOString().split('T')[0];
  return DB.procurement.filter(p => p.expected_delivery_date < today && p.procurement_status !== "Delivered");
}

// Mini inventory dashboard card listing
function renderMiniInventoryList() {
  return `
    <div style="display: flex; flex-direction: column; gap: 8px;">
      ${DB.inventory.map(inv => {
        const mat = DB.materials.find(m => m.id === inv.material_id);
        const low = mat && inv.available_quantity < mat.minimum_stock_level;
        return `
          <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px; background-color: var(--bg-main); border-radius: var(--radius-md); border: 1px solid ${low ? 'rgba(239, 68, 68, 0.2)' : 'var(--border-color)'}">
            <div>
              <div style="font-weight: 700; font-size: 13px;">${mat ? mat.material_name : "Unknown"}</div>
              <div style="font-size: 11px; color: var(--text-muted);">Min Level: ${mat ? mat.minimum_stock_level : 0} ${inv.unit || ''}</div>
            </div>
            <div style="text-align: right;">
              <div style="font-size: 15px; font-weight: 800; color: ${low ? 'var(--color-rejected)' : 'var(--color-approved)'}">${inv.available_quantity} ${mat ? mat.unit : ''}</div>
              ${low ? `<span style="font-size: 9px; font-weight: 700; color: var(--color-rejected); text-transform: uppercase;">Low Stock</span>` : ''}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// Dynamic visual charts drawing
function renderDirectorOverviewSVGChart(pendingChecks, pendingApp, pendingProc) {
  // Simple bar chart inside SVG
  const total = pendingChecks + pendingApp + pendingProc + 1; // avoid divide by zero
  const pctCheck = (pendingChecks / total) * 100;
  const pctApp = (pendingApp / total) * 100;
  const pctProc = (pendingProc / total) * 100;
  
  return `
    <svg width="220" height="220" viewBox="0 0 100 100" class="chart-svg">
      <circle cx="50" cy="50" r="40" fill="transparent" stroke="var(--border-color)" stroke-width="8"/>
      <!-- Store check (Orange) -->
      <circle cx="50" cy="50" r="40" fill="transparent" stroke="var(--color-pending)" stroke-width="8" 
        stroke-dasharray="${pctCheck * 2.51} 251" stroke-dashoffset="0"/>
      <!-- Approvals (Yellow/Amber) -->
      <circle cx="50" cy="50" r="40" fill="transparent" stroke="var(--color-warning)" stroke-width="8" 
        stroke-dasharray="${pctApp * 2.51} 251" stroke-dashoffset="-${pctCheck * 2.51}"/>
      <!-- Procurement (Blue) -->
      <circle cx="50" cy="50" r="40" fill="transparent" stroke="var(--color-inprogress)" stroke-width="8" 
        stroke-dasharray="${pctProc * 2.51} 251" stroke-dashoffset="-${(pctCheck + pctApp) * 2.51}"/>
      
      <text x="50" y="48" text-anchor="middle" font-weight="700" font-size="12" fill="white" font-family="var(--font-sans)">
        ${DB.requests.length}
      </text>
      <text x="50" y="62" text-anchor="middle" font-size="6" fill="var(--text-muted)" font-family="var(--font-sans)">
        Requests
      </text>
    </svg>
  `;
}

// ----------------------------------------------------
// 13. Screen Subview Renderers
// ----------------------------------------------------

// Notifications screen
function renderNotificationsScreen() {
  // Mark all as read
  DB.notifications.forEach(n => n.is_read = true);
  saveDB();
  
  return `
    <h2 class="page-title" style="margin-bottom: 20px;">System Notifications Log</h2>
    <div class="dashboard-panel">
      <div style="display: flex; flex-direction: column; gap: 10px;">
        ${DB.notifications.map(n => `
          <div style="padding: 12px 16px; background-color: var(--bg-main); border: 1px solid var(--border-color); border-radius: var(--radius-md); display: flex; align-items: flex-start; gap: 12px;">
            <div style="font-size: 18px;">🔔</div>
            <div style="flex: 1;">
              <div style="font-weight: 700; color: white;">${n.title}</div>
              <div style="font-size: 13px; color: var(--text-subtitle); margin-top: 2px;">${n.message}</div>
              <div style="font-size: 10px; color: var(--text-muted); margin-top: 6px;">${new Date(n.created_at).toLocaleString()}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// Create Material Request form (Site Engineer)
function renderCreateRequestScreen() {
  return `
    <div class="page-header">
      <div>
        <h2 class="page-title">New Material Demand Request</h2>
        <p class="page-subtitle">Submit site requirements for store checks</p>
      </div>
    </div>
    
    <div class="dashboard-panel" style="max-width: 620px; margin: 0 auto;">
      <form onsubmit="event.preventDefault(); submitCreateRequestForm()">
        <div class="form-group">
          <label class="form-label">Project / Site</label>
          <select id="req-site-id" class="form-control">
            <option value="site-1">Project A - Gachibowli Highrise Store</option>
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">Material Name</label>
          <select id="req-material-id" class="form-control" onchange="updateUnitLabel(this.value)">
            ${DB.materials.map(m => `<option value="${m.id}">${m.material_name} (${m.category})</option>`).join('')}
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">Quantity Required</label>
          <div style="display: flex; gap: 10px; align-items: center;">
            <input type="number" id="req-quantity" class="form-control" placeholder="Quantity value" required min="1">
            <span id="req-unit-label" style="font-weight: 600; color: var(--text-muted); min-width: 60px;">kg</span>
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label">Required Date</label>
          <input type="date" id="req-date" class="form-control" required value="2026-06-15">
        </div>
        
        <div class="form-group">
          <label class="form-label">Priority Level</label>
          <select id="req-priority" class="form-control">
            <option value="Normal">Normal</option>
            <option value="Low">Low</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent (Moves to queue top)</option>
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">Reason / Purpose of usage</label>
          <textarea id="req-reason" class="form-control" placeholder="Specify block, casting phase, or construction activity need..." required></textarea>
        </div>
        
        <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 24px;">
          <button type="button" class="action-btn-secondary" onclick="navigateTo('dashboard')">Cancel</button>
          <button type="submit" class="action-btn">Submit Request</button>
        </div>
      </form>
    </div>
  `;
}

function updateUnitLabel(matId) {
  const label = document.getElementById("req-unit-label");
  if (!label) return;
  const mat = DB.materials.find(m => m.id === matId);
  label.innerText = mat ? mat.unit : "units";
}

function submitCreateRequestForm() {
  const site = document.getElementById("req-site-id").value;
  const mat = document.getElementById("req-material-id").value;
  const qty = document.getElementById("req-quantity").value;
  const date = document.getElementById("req-date").value;
  const pri = document.getElementById("req-priority").value;
  const reason = document.getElementById("req-reason").value;
  
  const res = createMaterialRequest("proj-1", site, mat, qty, date, pri, reason);
  if (res.success) {
    navigateTo('my-requests');
  }
}

// Site Engineer list of requests
function renderMyRequestsScreen() {
  const myReqs = DB.requests.filter(r => r.requested_by_user_id === currentUser.id);
  return `
    <div class="page-header">
      <div>
        <h2 class="page-title">My Demand Requests</h2>
        <p class="page-subtitle">Track status transitions of your raised material demands</p>
      </div>
      <button class="action-btn" onclick="navigateTo('create-request')">➕ Create Demand Request</button>
    </div>
    ${renderRequestsTable(myReqs)}
  `;
}

// Pending Stock Checks (Store Manager)
function renderPendingChecksScreen() {
  const queue = DB.requests.filter(r => r.status === "Pending Store Check");
  
  return `
    <h2 class="page-title" style="margin-bottom: 20px;">Pending Stock Verifications</h2>
    ${queue.length === 0 ? `
      <div class="dashboard-panel" style="text-align: center; color: var(--text-muted); padding: 40px;">No requests awaiting stock checks.</div>
    ` : `
      <div class="data-table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>REQ No</th>
              <th>Requester</th>
              <th>Material Requested</th>
              <th>Qty Required</th>
              <th>Priority</th>
              <th>Available Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${queue.map(r => {
              const requester = DB.users.find(u => u.id === r.requested_by_user_id);
              const material = DB.materials.find(m => m.id === r.material_id);
              const inv = DB.inventory.find(i => i.material_id === r.material_id && i.site_id === r.site_id);
              const stock = inv ? inv.available_quantity : 0;
              return `
                <tr>
                  <td style="font-weight: 700;">${r.request_number}</td>
                  <td>${requester ? requester.full_name : "Unknown"}</td>
                  <td>${material ? material.material_name : "Unknown"}</td>
                  <td>${r.requested_quantity} ${r.unit}</td>
                  <td><span class="badge ${r.priority === 'Urgent' ? 'badge-rejected' : 'badge-inprogress'}">${r.priority}</span></td>
                  <td style="font-weight: 700; color: ${stock < r.requested_quantity ? 'var(--color-rejected)' : 'var(--color-approved)'}">${stock} ${r.unit}</td>
                  <td>
                    <button class="action-btn" style="padding: 4px 10px; font-size: 11.5px;" onclick="openStoreStockCheckModal('${r.id}')">Process Check</button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `}
  `;
}

// Inventory List (Store Manager)
function renderInventoryScreen() {
  return `
    <div class="page-header">
      <div>
        <h2 class="page-title">Store Inventory Ledger</h2>
        <p class="page-subtitle">Available warehouse stocks for Gachibowli Highrise site</p>
      </div>
    </div>
    
    <div class="data-table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Material Code</th>
            <th>Material Name</th>
            <th>Category</th>
            <th>Available Stock</th>
            <th>Min Threshold</th>
            <th>Status</th>
            <th>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          ${DB.inventory.map(inv => {
            const mat = DB.materials.find(m => m.id === inv.material_id);
            const low = mat && inv.available_quantity < mat.minimum_stock_level;
            return `
              <tr>
                <td style="font-weight: 700;">${mat ? mat.material_code : "Unknown"}</td>
                <td>${mat ? mat.material_name : "Unknown"}</td>
                <td>${mat ? mat.category : "Unknown"}</td>
                <td style="font-size: 15px; font-weight: 800; color: ${low ? 'var(--color-rejected)' : 'var(--color-approved)'}">${inv.available_quantity} ${mat ? mat.unit : ''}</td>
                <td>${mat ? mat.minimum_stock_level : 0} ${mat ? mat.unit : ''}</td>
                <td>
                  <span class="badge ${low ? 'badge-rejected' : 'badge-completed'}">${low ? 'Low Stock' : 'In Stock'}</span>
                </td>
                <td>${new Date(inv.last_updated).toLocaleString()}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// Issue Material manually outward (Store Manager)
function renderIssueMaterialScreen() {
  return `
    <h2 class="page-title" style="margin-bottom: 20px;">Manual Stock Outward Issue</h2>
    <div class="dashboard-panel" style="max-width: 580px;">
      <form onsubmit="event.preventDefault(); submitManualStockOutward()">
        <div class="form-group">
          <label class="form-label">Material to Issue</label>
          <select id="issue-material-id" class="form-control" onchange="updateManualIssueUnit(this.value)">
            ${DB.materials.map(m => `<option value="${m.id}">${m.material_name}</option>`).join('')}
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">Quantity to Issue</label>
          <div style="display: flex; gap: 10px; align-items: center;">
            <input type="number" id="issue-quantity" class="form-control" required min="1">
            <span id="issue-unit-label" style="font-weight:600; color: var(--text-muted);">kg</span>
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label">Purpose / Reference Notes</label>
          <textarea id="issue-purpose" class="form-control" placeholder="Specify block work, supervisor name, or ledger details..." required></textarea>
        </div>
        
        <button type="submit" class="action-btn" style="margin-top: 10px;">Issue Materials Outward</button>
      </form>
    </div>
  `;
}

function updateManualIssueUnit(matId) {
  const label = document.getElementById("issue-unit-label");
  if (!label) return;
  const mat = DB.materials.find(m => m.id === matId);
  label.innerText = mat ? mat.unit : "units";
}

function submitManualStockOutward() {
  const matId = document.getElementById("issue-material-id").value;
  const qty = parseFloat(document.getElementById("issue-quantity").value);
  const purpose = document.getElementById("issue-purpose").value;
  
  const inv = DB.inventory.find(i => i.material_id === matId && i.site_id === "site-1");
  if (!inv || inv.available_quantity < qty) {
    alert("Insufficient stock available in inventory!");
    return;
  }
  
  const before = inv.available_quantity;
  inv.available_quantity -= qty;
  inv.last_updated = new Date().toISOString();
  
  DB.ledger.push({
    id: "led-" + Date.now(),
    site_id: "site-1",
    material_id: matId,
    transaction_type: "OUTWARD",
    quantity: qty,
    reference_type: "ADJUSTMENT",
    reference_id: "manual",
    before_quantity: before,
    after_quantity: before - qty,
    created_by_user_id: currentUser.id,
    created_at: new Date().toISOString()
  });
  
  saveDB();
  addNotification("Material Issued", `Manually issued outward stock from store.`, "success");
  navigateTo("inventory");
}

// Receive Material deliveries (Store Manager)
function renderReceiveMaterialScreen() {
  // Fetch POs waiting delivery
  const pos = DB.requests.filter(r => ["PO Created", "Dispatched", "Partially Delivered"].includes(r.status));
  
  return `
    <h2 class="page-title" style="margin-bottom: 20px;">Receive Supplier Material Deliveries</h2>
    ${pos.length === 0 ? `
      <div class="dashboard-panel" style="text-align: center; color: var(--text-muted); padding: 40px;">No pending procurement delivery orders expected at Gachibowli site.</div>
    ` : `
      <div class="data-table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>REQ No</th>
              <th>PO Number</th>
              <th>Material</th>
              <th>Expected Qty</th>
              <th>Vendor Supplier</th>
              <th>PO expected Delivery</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${pos.map(r => {
              const proc = DB.procurement.find(p => p.material_request_id === r.id);
              const vendor = DB.vendors.find(v => v.id === (proc ? proc.vendor_id : ''));
              const material = DB.materials.find(m => m.id === r.material_id);
              return `
                <tr>
                  <td style="font-weight:700;">${r.request_number}</td>
                  <td style="font-weight:700; color: #10B981;">${proc ? proc.po_number : "N/A"}</td>
                  <td>${material ? material.material_name : "Unknown"}</td>
                  <td style="font-weight: 700;">${proc ? proc.approved_quantity : r.requested_quantity} ${r.unit}</td>
                  <td>${vendor ? vendor.vendor_name : "Unknown"}</td>
                  <td>${proc ? proc.expected_delivery_date : "N/A"}</td>
                  <td>
                    <button class="action-btn" style="padding: 4px 10px; font-size: 11.5px; background: linear-gradient(135deg, #10B981 0%, #059669 100%);" onclick="openReceiveMaterialModal('${r.id}')">Log GRN</button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `}
  `;
}

// PM Approval Queue (Project Manager)
function renderPMApprovalQueue() {
  const queue = DB.requests.filter(r => ["Partially Issued - Waiting for Approval", "No Stock - Waiting for Approval"].includes(r.status));
  return `
    <h2 class="page-title" style="margin-bottom: 20px;">Material Approvals Pending</h2>
    ${renderPMApprovalQueueTable(queue)}
  `;
}

function renderPMApprovalQueueTable(queue) {
  if (queue.length === 0) {
    return `<div class="dashboard-panel" style="text-align: center; color: var(--text-muted); padding: 40px;">No shortage items awaiting manager approvals.</div>`;
  }
  
  return `
    <div class="data-table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>REQ No</th>
            <th>Material</th>
            <th>Total Demand</th>
            <th>Issued Stock</th>
            <th>Procurement Shortage</th>
            <th>Priority</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${queue.map(r => {
            const check = DB.storeChecks.find(c => c.material_request_id === r.id);
            const material = DB.materials.find(m => m.id === r.material_id);
            const shortage = check ? check.shortage_quantity : r.requested_quantity;
            const issued = check ? check.issued_quantity : 0;
            return `
              <tr>
                <td style="font-weight: 700;">${r.request_number}</td>
                <td>${material ? material.material_name : "Unknown"}</td>
                <td>${r.requested_quantity} ${r.unit}</td>
                <td>${issued} ${r.unit}</td>
                <td style="font-size: 14px; font-weight: 800; color: var(--color-pending);">${shortage} ${r.unit}</td>
                <td><span class="badge ${r.priority === 'Urgent' ? 'badge-rejected' : 'badge-inprogress'}">${r.priority}</span></td>
                <td>
                  <button class="action-btn" style="padding: 4px 10px; font-size: 11.5px;" onclick="openPMApprovalModal('${r.id}')">Approve / Modify</button>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderPMApprovedList() {
  const approvedReqs = DB.requests.filter(r => ["Approved for Procurement", "Partially Approved for Procurement", "PO Created", "Dispatched", "Delivered", "Goods Received", "Completed"].includes(r.status));
  
  return `
    <h2 class="page-title" style="margin-bottom: 20px;">Approved Purchase Requests History</h2>
    ${renderRequestsTable(approvedReqs)}
  `;
}

// Procurement approved request list
function renderProcurementApproved() {
  const list = DB.requests.filter(r => ["Approved for Procurement", "Partially Approved for Procurement"].includes(r.status));
  return `
    <h2 class="page-title" style="margin-bottom: 20px;">Approved Requests Waiting Purchase</h2>
    ${renderProcurementApprovedTable(list)}
  `;
}

function renderProcurementApprovedTable(list) {
  if (list.length === 0) {
    return `<div class="dashboard-panel" style="text-align: center; color: var(--text-muted); padding: 40px;">No requests approved for procurement.</div>`;
  }
  
  return `
    <div class="data-table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>REQ No</th>
            <th>Material Details</th>
            <th>Approved Qty</th>
            <th>Required Date</th>
            <th>Priority</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(r => {
            const appr = DB.approvals.find(a => a.material_request_id === r.id);
            const qty = appr ? appr.approved_quantity : r.requested_quantity;
            const material = DB.materials.find(m => m.id === r.material_id);
            return `
              <tr>
                <td style="font-weight: 700;">${r.request_number}</td>
                <td>${material ? material.material_name : "Unknown"}</td>
                <td style="font-size: 14px; font-weight: 800; color: #10B981;">${qty} ${r.unit}</td>
                <td>${r.required_date}</td>
                <td><span class="badge ${r.priority === 'Urgent' ? 'badge-rejected' : 'badge-inprogress'}">${r.priority}</span></td>
                <td>
                  <button class="action-btn" style="padding: 4px 10px; font-size: 11.5px;" onclick="openCreatePOModal('${r.id}')">Create PO / Quotes</button>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// Procurement Purchase Orders list
function renderPurchaseOrders() {
  return `
    <h2 class="page-title" style="margin-bottom: 20px;">Purchase Orders Directory</h2>
    ${renderMiniPOList()}
  `;
}

function renderMiniPOList() {
  if (DB.procurement.length === 0) {
    return `<div class="dashboard-panel" style="text-align: center; color: var(--text-muted); padding: 20px;">No Purchase Orders generated yet.</div>`;
  }
  
  return `
    <div class="data-table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>PO Number</th>
            <th>Req Ref</th>
            <th>Approved Qty</th>
            <th>Vendor Supplier</th>
            <th>Quote Amount</th>
            <th>PO Status</th>
          </tr>
        </thead>
        <tbody>
          ${DB.procurement.map(p => {
            const req = DB.requests.find(r => r.id === p.material_request_id);
            const vendor = DB.vendors.find(v => v.id === p.vendor_id);
            return `
              <tr>
                <td style="font-weight: 700; color: #10B981;">${p.po_number}</td>
                <td>${req ? req.request_number : "N/A"}</td>
                <td>${p.approved_quantity}</td>
                <td>${vendor ? vendor.vendor_name : "Unknown"}</td>
                <td style="font-weight: 600;">₹${p.quote_amount.toLocaleString()}</td>
                <td>
                  <span class="badge badge-${getStatusClass(p.procurement_status)}">${p.procurement_status}</span>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// Procurement delivery dispatch tracking
function renderDeliveryTracking() {
  const records = DB.procurement.filter(p => p.procurement_status !== "Delivered" && p.procurement_status !== "Goods Received");
  
  return `
    <h2 class="page-title" style="margin-bottom: 20px;">Purchase Order Deliveries Tracker</h2>
    ${records.length === 0 ? `
      <div class="dashboard-panel" style="text-align: center; color: var(--text-muted); padding: 40px;">No transit deliveries currently active.</div>
    ` : `
      <div class="data-table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>PO Number</th>
              <th>Material</th>
              <th>Ordered Qty</th>
              <th>Vendor</th>
              <th>Expected Date</th>
              <th>PO Stage</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${records.map(p => {
              const req = DB.requests.find(r => r.id === p.material_request_id);
              const material = req ? DB.materials.find(m => m.id === req.material_id) : null;
              const vendor = DB.vendors.find(v => v.id === p.vendor_id);
              return `
                <tr>
                  <td style="font-weight: 700; color: #10B981;">${p.po_number}</td>
                  <td>${material ? material.material_name : "Unknown"}</td>
                  <td>${p.approved_quantity}</td>
                  <td>${vendor ? vendor.vendor_name : "Unknown"}</td>
                  <td>${p.expected_delivery_date}</td>
                  <td><span class="badge badge-${getStatusClass(p.procurement_status)}">${p.procurement_status}</span></td>
                  <td>
                    ${p.procurement_status === 'PO Created' ? `
                      <button class="action-btn" style="padding: 4px 10px; font-size: 11.5px;" onclick="updateProcurementStatus('${p.id}', 'Dispatched')">Dispatch</button>
                    ` : `
                      <span style="color: var(--text-muted); font-size:11.5px;">Dispatched</span>
                    `}
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `}
  `;
}

// Finance Invoices Matching Table
function renderInvoiceMatching() {
  return `
    <h2 class="page-title" style="margin-bottom: 20px;">Three-Way Invoice matching Desk</h2>
    ${renderFinanceMatchingTable()}
  `;
}

function renderFinanceMatchingTable() {
  // Invoices Matching requires PO created
  if (DB.procurement.length === 0) {
    return `<div class="dashboard-panel" style="text-align: center; color: var(--text-muted); padding: 40px;">No processed procurement orders to match.</div>`;
  }
  
  return `
    <div class="data-table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>PO Number</th>
            <th>Material Ordered</th>
            <th>Received GRN Qty</th>
            <th>Uploaded Invoice</th>
            <th>Verification Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${DB.procurement.map(p => {
            const req = DB.requests.find(r => r.id === p.material_request_id);
            const material = req ? DB.materials.find(m => m.id === req.material_id) : null;
            const grn = DB.goodsReceipts.find(g => g.material_request_id === req?.id);
            const invoice = DB.invoices.find(i => i.procurement_record_id === p.id);
            
            let matchStatus = "Pending Invoice";
            let matchClass = "pending";
            if (invoice) {
              matchStatus = invoice.matched_status;
              matchClass = invoice.matched_status === "Matched" ? "matched" : "mismatch";
            } else if (grn) {
              matchStatus = "Pending Invoice Upload";
              matchClass = "pending";
            } else {
              matchStatus = "Awaiting GRN Delivery";
              matchClass = "draft";
            }
            
            return `
              <tr>
                <td style="font-weight: 700; color: #10B981;">${p.po_number}</td>
                <td>${material ? material.material_name : "Unknown"}</td>
                <td>${grn ? `${grn.accepted_quantity} ${material?.unit}` : `<span style="color: var(--text-muted);">None</span>`}</td>
                <td>${invoice ? `₹${invoice.invoice_amount.toLocaleString()}` : `<span style="color: var(--text-muted);">None</span>`}</td>
                <td>
                  <span class="match-box ${matchClass}" style="padding: 2px 8px; border-radius: var(--radius-sm); border: 1px solid; display: inline-block;">${matchStatus}</span>
                </td>
                <td>
                  ${grn && !invoice ? `
                    <button class="action-btn" style="padding: 4px 10px; font-size: 11.5px;" onclick="openFinanceMatchModal('${p.id}')">Upload & Verify</button>
                  ` : invoice ? `
                    <span style="font-size: 12px; color: var(--color-approved); font-weight:600;">Match Finalized</span>
                  ` : `
                    <span style="color: var(--text-muted); font-size: 12px;">GRN Pending</span>
                  `}
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// All Requests (Director / Admin)
function renderAllRequests() {
  return `
    <h2 class="page-title" style="margin-bottom: 20px;">Global Operations demands Logs</h2>
    ${renderRequestsTable(DB.requests)}
  `;
}

// User management (Director / Admin)
function renderUserManagement() {
  return `
    <h2 class="page-title" style="margin-bottom: 20px;">Platform Users Control</h2>
    <div class="data-table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Assigned Project / Site</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${DB.users.map(u => `
            <tr>
              <td style="font-weight:700;">${u.full_name}</td>
              <td>${u.email}</td>
              <td><span class="user-role-badge">${u.role}</span></td>
              <td>${u.assigned_site_id ? "Gachibowli Highrise Store" : "Office Corporate Admin"}</td>
              <td><span class="badge badge-completed">Active</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// Material Master (Director / Admin)
function renderMaterialMaster() {
  return `
    <h2 class="page-title" style="margin-bottom: 20px;">Material Master catalogue</h2>
    <div class="data-table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Material Code</th>
            <th>Material Name</th>
            <th>Category</th>
            <th>Default Unit</th>
            <th>Min Threshold</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${DB.materials.map(m => `
            <tr>
              <td style="font-weight:700;">${m.material_code}</td>
              <td>${m.material_name}</td>
              <td>${m.category}</td>
              <td>${m.unit}</td>
              <td style="font-weight:700;">${m.minimum_stock_level} ${m.unit}</td>
              <td><span class="badge badge-completed">Active</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// Reports Section (Director / Admin)
function renderReportsScreen() {
  const lowStock = checkLowStockCount();
  const poSum = DB.procurement.reduce((acc, p) => acc + p.quote_amount, 0);
  
  return `
    <h2 class="page-title" style="margin-bottom: 20px;">Corporate Analytics & Reports</h2>
    <div class="dashboard-sections">
      <div class="dashboard-panel">
        <div class="panel-title">Low Stock Alert Report</div>
        <div class="data-table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Material</th>
                <th>Current Qty</th>
                <th>Min stock Threshold</th>
                <th>Shortfall</th>
              </tr>
            </thead>
            <tbody>
              ${DB.inventory.map(inv => {
                const mat = DB.materials.find(m => m.id === inv.material_id);
                if (!mat || inv.available_quantity >= mat.minimum_stock_level) return '';
                return `
                  <tr>
                    <td>${mat.material_name}</td>
                    <td style="color: var(--color-rejected); font-weight:700;">${inv.available_quantity} ${mat.unit}</td>
                    <td>${mat.minimum_stock_level} ${mat.unit}</td>
                    <td style="font-weight:700;">${mat.minimum_stock_level - inv.available_quantity} ${mat.unit}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
      
      <div class="dashboard-panel">
        <div class="panel-title">Procurement Spend Summary</div>
        <div style="padding: 20px; text-align: center; border-radius: var(--radius-lg); background-color: var(--bg-main); border: 1px solid var(--border-color);">
          <div style="font-size: 12px; color: var(--text-muted); text-transform: uppercase;">Total Procurement Spend</div>
          <div style="font-size: 36px; font-weight: 800; color: #10B981; margin: 10px 0;">₹${poSum.toLocaleString()}</div>
          <div style="font-size: 11.5px; color: var(--text-subtitle);">Based on Deccan Cements & Steel supplier POs.</div>
        </div>
      </div>
    </div>
  `;
}

// ----------------------------------------------------
// 14. Modals Overlay Window Render Templates
// ----------------------------------------------------
function renderModalsTemplates() {
  const mount = document.getElementById("modal-container");
  if (!mount) return;
  
  mount.innerHTML = `
    <!-- Duplicate Request Warning Modal -->
    <div class="modal-overlay" id="duplicate-warning-modal">
      <div class="modal-window">
        <div class="modal-header">
          <div class="modal-title">⚠️ Duplicate Request Detected</div>
          <button class="modal-close-btn" onclick="closeModal('duplicate-warning-modal')">×</button>
        </div>
        <div class="modal-body">
          <div class="alert-warning-card">
            A material demand request for this material has already been submitted for the same project site today.
          </div>
          <p style="font-size:13.5px; color: var(--text-subtitle); line-height: 1.5;">
            "Similar request already exists. Do you still want to continue?"
          </p>
        </div>
        <div class="modal-footer">
          <button class="action-btn-secondary" onclick="closeModal('duplicate-warning-modal')">No, Cancel</button>
          <button class="action-btn" onclick="submitBypassDuplicateRequest()">Yes, Submit Anyway</button>
        </div>
      </div>
    </div>
    
    <!-- Store Stock Check Modal -->
    <div class="modal-overlay" id="store-stock-check-modal">
      <div class="modal-window" id="store-stock-check-content"></div>
    </div>
    
    <!-- PM Approval Shortage Modal -->
    <div class="modal-overlay" id="pm-approval-modal">
      <div class="modal-window" id="pm-approval-content"></div>
    </div>
    
    <!-- Procurement Create PO Modal -->
    <div class="modal-overlay" id="proc-po-modal">
      <div class="modal-window" id="proc-po-content"></div>
    </div>
    
    <!-- Store Receive Material Modal -->
    <div class="modal-overlay" id="receive-material-modal">
      <div class="modal-window" id="receive-material-content"></div>
    </div>
    
    <!-- Finance Match Invoice Modal -->
    <div class="modal-overlay" id="finance-match-modal">
      <div class="modal-window" id="finance-match-content"></div>
    </div>
    
    <!-- Request Details Modal -->
    <div class="modal-overlay" id="request-details-modal">
      <div class="modal-window" id="request-details-content"></div>
    </div>
  `;
}

function submitBypassDuplicateRequest() {
  if (pendingRequestData) {
    // Force creation by pushing directly bypassing check
    const material = DB.materials.find(m => m.id === pendingRequestData.materialId);
    const num = "REQ-2026-" + String(DB.requests.length + 2).padStart(4, "0");
    const newReq = {
      id: "req-" + Date.now(),
      request_number: num,
      requested_by_user_id: currentUser.id,
      project_id: pendingRequestData.projectId,
      site_id: pendingRequestData.siteId,
      material_id: pendingRequestData.materialId,
      requested_quantity: parseFloat(pendingRequestData.quantity),
      unit: material ? material.unit : "units",
      required_date: pendingRequestData.reqDate,
      priority: pendingRequestData.priority,
      reason: pendingRequestData.reason,
      status: "Pending Store Check",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    DB.requests.unshift(newReq);
    saveDB();
    addNotification("Forced Request Raised", `Duplicate request bypassed. REQ ${num} created.`, "success");
    pendingRequestData = null;
    closeModal("duplicate-warning-modal");
    navigateTo("my-requests");
  }
}

// Stock Check Popup (Store Manager)
function openStoreStockCheckModal(requestId) {
  const req = DB.requests.find(r => r.id === requestId);
  if (!req) return;
  
  const content = document.getElementById("store-stock-check-content");
  const material = DB.materials.find(m => m.id === req.material_id);
  const inv = DB.inventory.find(i => i.material_id === req.material_id && i.site_id === req.site_id);
  const available = inv ? inv.available_quantity : 0;
  
  content.innerHTML = `
    <div class="modal-header">
      <div class="modal-title">Inventory Check: ${req.request_number}</div>
      <button class="modal-close-btn" onclick="closeModal('store-stock-check-modal')">×</button>
    </div>
    <div class="modal-body">
      ${getRequestInfoHtml(req)}
      
      <div style="margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 16px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 12px; font-weight:600;">
          <span style="color: var(--text-muted);">Available Warehouse Stock:</span>
          <span style="color: ${available < req.requested_quantity ? 'var(--color-rejected)' : 'var(--color-approved)'}">${available} ${req.unit}</span>
        </div>
        
        <form onsubmit="event.preventDefault(); submitStoreCheckForm('${req.id}')">
          <div class="form-group">
            <label class="form-label">Quantity to Issue from Store</label>
            <input type="number" id="check-issue-qty" class="form-control" max="${Math.min(req.requested_quantity, available)}" min="0" required value="${Math.min(req.requested_quantity, available)}">
            <span style="font-size: 11px; color: var(--text-muted); margin-top: 4px; display: inline-block;">
              Remaining deficit shortage will go to Project Manager for procurement approvals.
            </span>
          </div>
          <div class="form-group">
            <label class="form-label">Store Comments / Verification Notes</label>
            <textarea id="check-comment" class="form-control" required placeholder="Describe stock availability or block locations..."></textarea>
          </div>
          
          <div style="display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px;">
            <button type="button" class="action-btn-secondary" style="background-color: var(--overlay-red); color: var(--color-rejected);" onclick="submitStoreRejection('${req.id}')">Reject Request</button>
            <button type="submit" class="action-btn">Issue & Forward Shortage</button>
          </div>
        </form>
      </div>
    </div>
  `;
  openModal("store-stock-check-modal");
}

function submitStoreCheckForm(reqId) {
  const issueQty = document.getElementById("check-issue-qty").value;
  const comment = document.getElementById("check-comment").value;
  processStoreCheck(reqId, issueQty, comment);
  closeModal("store-stock-check-modal");
  renderApp();
}

function submitStoreRejection(reqId) {
  const comment = document.getElementById("check-comment").value;
  if (!comment) {
    alert("Please enter a reason for rejection in comments!");
    return;
  }
  rejectRequestByStore(reqId, comment);
  closeModal("store-stock-check-modal");
  renderApp();
}

// Shortage approvals (PM)
function openPMApprovalModal(reqId) {
  const req = DB.requests.find(r => r.id === reqId);
  if (!req) return;
  
  const content = document.getElementById("pm-approval-content");
  const check = DB.storeChecks.find(c => c.material_request_id === req.id);
  const shortage = check ? check.shortage_quantity : req.requested_quantity;
  
  content.innerHTML = `
    <div class="modal-header">
      <div class="modal-title">PM Approval Decision: ${req.request_number}</div>
      <button class="modal-close-btn" onclick="closeModal('pm-approval-modal')">×</button>
    </div>
    <div class="modal-body">
      ${getRequestInfoHtml(req)}
      
      <div style="margin-top: 15px; background-color: var(--overlay-blue); padding: 12px; border-radius: var(--radius-md); border: 1px solid rgba(59,130,246,0.15);">
        <div style="font-weight: 700; font-size:12.5px;">Storekeeper Stock Report:</div>
        <div style="font-size: 13px; color: var(--text-subtitle); margin-top: 4px;">
          Store Issued: <strong>${check ? check.issued_quantity : 0} ${req.unit}</strong> | 
          Required Purchase Shortage: <strong style="color: var(--color-pending);">${shortage} ${req.unit}</strong>
        </div>
        <div style="font-size: 12px; color: var(--text-muted); margin-top: 6px; font-style: italic;">
          "${check ? check.store_comment : 'No stock.'}"
        </div>
      </div>
      
      <form onsubmit="event.preventDefault(); submitPMApproval('${req.id}', 'Approved')" style="margin-top: 20px;">
        <div class="form-group">
          <label class="form-label">Approved Quantity (Shortage Modification)</label>
          <input type="number" id="appr-quantity" class="form-control" min="1" max="${shortage}" value="${shortage}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Approval Comments / PM instructions</label>
          <textarea id="appr-comment" class="form-control" required placeholder="Approved, proceed with purchase order..."></textarea>
        </div>
        
        <div style="display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px;">
          <button type="button" class="action-btn-secondary" style="background-color: var(--overlay-red); color: var(--color-rejected);" onclick="submitPMApproval('${req.id}', 'Rejected')">Reject Shortage</button>
          <button type="submit" class="action-btn">Approve Purchase</button>
        </div>
      </form>
    </div>
  `;
  openModal("pm-approval-modal");
}

function submitPMApproval(reqId, status) {
  const qty = document.getElementById("appr-quantity").value;
  const comment = document.getElementById("appr-comment").value;
  approveShortageRequest(reqId, qty, status, comment);
  closeModal("pm-approval-modal");
  renderApp();
}

// Procurement PO Generator
function openCreatePOModal(reqId) {
  const req = DB.requests.find(r => r.id === reqId);
  if (!req) return;
  
  const content = document.getElementById("proc-po-content");
  const appr = DB.approvals.find(a => a.material_request_id === req.id);
  const qty = appr ? appr.approved_quantity : req.requested_quantity;
  const poNum = "PO-2026-" + String(DB.procurement.length + 1002);
  
  content.innerHTML = `
    <div class="modal-header">
      <div class="modal-title">Generate Vendor Purchase Order</div>
      <button class="modal-close-btn" onclick="closeModal('proc-po-modal')">×</button>
    </div>
    <div class="modal-body">
      ${getRequestInfoHtml(req)}
      
      <form onsubmit="event.preventDefault(); submitCreatePO('${req.id}')" style="margin-top: 20px;">
        <div class="details-grid">
          <div class="form-group">
            <label class="form-label">Approved Shortage Qty</label>
            <input type="number" id="po-qty" class="form-control" value="${qty}" readonly>
          </div>
          <div class="form-group">
            <label class="form-label">PO Code generated</label>
            <input type="text" id="po-number" class="form-control" value="${poNum}" readonly>
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label">Select Registered Vendor Supplier</label>
          <select id="po-vendor-id" class="form-control" onchange="calculateQuoteAmount('${qty}')">
            ${DB.vendors.map(v => `<option value="${v.id}">${v.vendor_name} (GST: ${v.gst_number})</option>`).join('')}
          </select>
        </div>
        
        <div class="details-grid">
          <div class="form-group">
            <label class="form-label">Negotiated Quote Rate (Per Unit)</label>
            <input type="number" id="po-unit-rate" class="form-control" value="300" oninput="calculateQuoteAmount('${qty}')">
          </div>
          <div class="form-group">
            <label class="form-label">Total Selected Quote (₹)</label>
            <input type="number" id="po-quote-amount" class="form-control" value="${qty * 300}" readonly>
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label">Vendor Expected Delivery Date</label>
          <input type="date" id="po-expected-date" class="form-control" required value="2026-06-18">
        </div>
        
        <div style="display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px;">
          <button type="button" class="action-btn-secondary" onclick="closeModal('proc-po-modal')">Close</button>
          <button type="submit" class="action-btn">Generate & Disburse PO</button>
        </div>
      </form>
    </div>
  `;
  openModal("proc-po-modal");
}

function calculateQuoteAmount(qty) {
  const rate = parseFloat(document.getElementById("po-unit-rate").value) || 0;
  const quote = document.getElementById("po-quote-amount");
  if (quote) {
    quote.value = qty * rate;
  }
}

function submitCreatePO(reqId) {
  const qty = document.getElementById("po-qty").value;
  const poNum = document.getElementById("po-number").value;
  const vendor = document.getElementById("po-vendor-id").value;
  const quote = document.getElementById("po-quote-amount").value;
  const expDate = document.getElementById("po-expected-date").value;
  
  createPurchaseOrder(reqId, qty, vendor, quote, poNum, expDate);
  closeModal("proc-po-modal");
  renderApp();
}

// Receive material check (Store Manager)
function openReceiveMaterialModal(reqId) {
  const req = DB.requests.find(r => r.id === reqId);
  if (!req) return;
  
  const content = document.getElementById("receive-material-content");
  const proc = DB.procurement.find(p => p.material_request_id === req.id);
  const qty = proc ? proc.approved_quantity : req.requested_quantity;
  const challanNo = "CH-" + String(Math.floor(Math.random() * 9000) + 1000);
  
  content.innerHTML = `
    <div class="modal-header">
      <div class="modal-title">Receipt Inward Goods note: ${req.request_number}</div>
      <button class="modal-close-btn" onclick="closeModal('receive-material-modal')">×</button>
    </div>
    <div class="modal-body">
      ${getRequestInfoHtml(req)}
      
      <form onsubmit="event.preventDefault(); submitReceiveMaterial('${req.id}')" style="margin-top: 20px;">
        <div class="details-grid">
          <div class="form-group">
            <label class="form-label">Ordered Qty (PO)</label>
            <input type="number" id="rec-ordered-qty" class="form-control" value="${qty}" readonly>
          </div>
          <div class="form-group">
            <label class="form-label">Challan / Bill Number</label>
            <input type="text" id="rec-challan-no" class="form-control" value="${challanNo}" required>
          </div>
        </div>
        
        <div class="details-grid">
          <div class="form-group">
            <label class="form-label">Delivered Quantity (Supplier Challan)</label>
            <input type="number" id="rec-delivered-qty" class="form-control" min="1" max="${qty}" value="${qty}" required oninput="syncAcceptedQty(this.value)">
          </div>
          <div class="form-group">
            <label class="form-label">Accepted Quantity (Inward Warehouse)</label>
            <input type="number" id="rec-accepted-qty" class="form-control" min="1" max="${qty}" value="${qty}" required>
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label">Upload Challan Slip / Receipt Image</label>
          <input type="text" id="rec-challan-photo" class="form-control" value="challan_slip_${challanNo}.png" readonly>
        </div>
        
        <div class="form-group">
          <label class="form-label">Quality Verification Status</label>
          <select id="rec-quality" class="form-control">
            <option value="Accepted">Accepted (Passed quality checks)</option>
            <option value="Partially Accepted">Partially Accepted (Minor defect returns)</option>
            <option value="Rejected">Rejected (Total quality failure)</option>
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">Delivery Verification Comments</label>
          <textarea id="rec-comment" class="form-control" required placeholder="Inspected items. Safe unloading done..."></textarea>
        </div>
        
        <div style="display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px;">
          <button type="button" class="action-btn-secondary" onclick="closeModal('receive-material-modal')">Close</button>
          <button type="submit" class="action-btn" style="background: linear-gradient(135deg, #10B981 0%, #059669 100%);">Complete Goods Receipt Note</button>
        </div>
      </form>
    </div>
  `;
  openModal("receive-material-modal");
}

function syncAcceptedQty(val) {
  const accept = document.getElementById("rec-accepted-qty");
  if (accept) {
    accept.value = val;
  }
}

function submitReceiveMaterial(reqId) {
  const challan = document.getElementById("rec-challan-no").value;
  const delivered = document.getElementById("rec-delivered-qty").value;
  const accepted = document.getElementById("rec-accepted-qty").value;
  const quality = document.getElementById("rec-quality").value;
  const comment = document.getElementById("rec-comment").value;
  
  processGoodsReceived(reqId, challan, delivered, accepted, quality, comment);
  closeModal("receive-material-modal");
  renderApp();
}

// Finance Match Invoices
function openFinanceMatchModal(recordId) {
  const proc = DB.procurement.find(p => p.id === recordId);
  if (!proc) return;
  const req = DB.requests.find(r => r.id === proc.material_request_id);
  const grn = DB.goodsReceipts.find(g => g.material_request_id === req?.id);
  
  const content = document.getElementById("finance-match-content");
  const invoiceNo = "INV-" + String(Math.floor(Math.random() * 90000) + 10000);
  
  content.innerHTML = `
    <div class="modal-header">
      <div class="modal-title">Three-Way Matching & Invoicing</div>
      <button class="modal-close-btn" onclick="closeModal('finance-match-modal')">×</button>
    </div>
    <div class="modal-body">
      <div class="three-way-match-indicator">
        <div class="match-box matched">1. PO OK (₹${proc.quote_amount})</div>
        <div class="match-box matched">2. GRN OK (${grn ? grn.accepted_quantity : 0} units)</div>
        <div class="match-box pending" id="match-verify-box">3. Invoice Check</div>
      </div>
      
      <form onsubmit="event.preventDefault(); submitInvoiceMatching('${proc.id}')">
        <div class="form-group">
          <label class="form-label">Vendor Invoice Number</label>
          <input type="text" id="fin-invoice-no" class="form-control" value="${invoiceNo}" required>
        </div>
        
        <div class="details-grid">
          <div class="form-group">
            <label class="form-label">Invoice Quantity</label>
            <input type="number" id="fin-invoice-qty" class="form-control" value="${proc.approved_quantity}" required oninput="runThreeWayMatchCheck('${proc.approved_quantity}', '${grn ? grn.accepted_quantity : 0}')">
          </div>
          <div class="form-group">
            <label class="form-label">Invoice Bill Amount (₹)</label>
            <input type="number" id="fin-invoice-amt" class="form-control" value="${proc.quote_amount}" required>
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label">Three-Way Audit Result</label>
          <input type="text" id="fin-match-status" class="form-control" value="Matched" readonly style="font-weight:700; color: var(--color-approved);">
        </div>
        
        <div class="form-group">
          <label class="form-label">Disbursal Action / Payment</label>
          <select id="fin-payment-status" class="form-control">
            <option value="Payment Processed">Disburse Immediately (Payment Processed)</option>
            <option value="Payment Pending">Authorize Payment (Payment Pending)</option>
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">Finance Auditor Comments</label>
          <textarea id="fin-comment" class="form-control" required placeholder="Verification passed. Amount matched PO items..."></textarea>
        </div>
        
        <div style="display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px;">
          <button type="button" class="action-btn-secondary" onclick="closeModal('finance-match-modal')">Close</button>
          <button type="submit" class="action-btn">Finalize Audit Matching</button>
        </div>
      </form>
    </div>
  `;
  openModal("finance-match-modal");
}

function runThreeWayMatchCheck(poQty, grnQty) {
  const invQty = parseFloat(document.getElementById("fin-invoice-qty").value) || 0;
  const statusField = document.getElementById("fin-match-status");
  const verifyBox = document.getElementById("match-verify-box");
  
  const matches = (invQty === parseFloat(poQty) && invQty === parseFloat(grnQty));
  
  if (statusField && verifyBox) {
    if (matches) {
      statusField.value = "Matched";
      statusField.style.color = "var(--color-approved)";
      verifyBox.className = "match-box matched";
      verifyBox.innerText = "3. Invoice Matched";
    } else {
      statusField.value = "Mismatch Found";
      statusField.style.color = "var(--color-rejected)";
      verifyBox.className = "match-box mismatch";
      verifyBox.innerText = "3. Mismatch Alert";
    }
  }
}

function submitInvoiceMatching(procId) {
  const invNo = document.getElementById("fin-invoice-no").value;
  const date = new Date().toISOString().split('T')[0];
  const amt = document.getElementById("fin-invoice-amt").value;
  const matched = document.getElementById("fin-match-status").value;
  const payment = document.getElementById("fin-payment-status").value;
  const comment = document.getElementById("fin-comment").value;
  
  processInvoiceMatching(procId, invNo, date, amt, matched, payment, comment);
  closeModal("finance-match-modal");
  renderApp();
}

// General Request Details Modal
function openRequestDetailsModal(reqId) {
  const req = DB.requests.find(r => r.id === reqId);
  if (!req) return;
  
  const content = document.getElementById("request-details-content");
  const material = DB.materials.find(m => m.id === req.material_id);
  const site = DB.sites.find(s => s.id === req.site_id);
  const check = DB.storeChecks.find(c => c.material_request_id === req.id);
  const appr = DB.approvals.find(a => a.material_request_id === req.id);
  const proc = DB.procurement.find(p => p.material_request_id === req.id);
  const grn = DB.goodsReceipts.find(g => g.material_request_id === req.id);
  const invoice = proc ? DB.invoices.find(i => i.procurement_record_id === proc.id) : null;
  
  content.innerHTML = `
    <div class="modal-header">
      <div class="modal-title">Demands Audit Trail: ${req.request_number}</div>
      <button class="modal-close-btn" onclick="closeModal('request-details-modal')">×</button>
    </div>
    <div class="modal-body">
      ${getRequestInfoHtml(req)}
      
      <div style="margin-top: 20px; border-top: 1px solid var(--border-color); padding-top: 16px;">
        <h4 style="font-size:13px; font-weight:700; color: white; margin-bottom: 12px; text-transform: uppercase;">Audit Trail Timeline</h4>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <!-- Timeline point 1: Creation -->
          <div style="display: flex; gap: 12px; font-size:12.5px;">
            <div style="color: var(--color-approved); font-weight:bold;">●</div>
            <div>
              <strong>Raised by Site:</strong> Request created for ${req.requested_quantity} ${req.unit} cement. Required by ${req.required_date}.
              <div style="font-size:10px; color: var(--text-muted);">${new Date(req.created_at).toLocaleString()}</div>
            </div>
          </div>
          
          <!-- Timeline point 2: Store Check -->
          ${check ? `
            <div style="display: flex; gap: 12px; font-size:12.5px;">
              <div style="color: ${check.store_comment.includes('REJECTED') ? 'var(--color-rejected)' : 'var(--color-pending)'}; font-weight:bold;">●</div>
              <div>
                <strong>Storekeeper Stock Verification:</strong><br>
                Warehouse Available: ${check.available_quantity_at_check} ${req.unit}<br>
                Issued out: ${check.issued_quantity} ${req.unit}<br>
                Shortage calculated: ${check.shortage_quantity} ${req.unit}
                <div style="font-style: italic; color: var(--text-subtitle); margin-top:2px;">"${check.store_comment}"</div>
                <div style="font-size:10px; color: var(--text-muted);">${new Date(check.checked_at).toLocaleString()}</div>
              </div>
            </div>
          ` : ''}
          
          <!-- Timeline point 3: Manager Approval -->
          ${appr ? `
            <div style="display: flex; gap: 12px; font-size:12.5px;">
              <div style="color: ${appr.approval_status === 'Approved' ? 'var(--color-approved)' : 'var(--color-rejected)'}; font-weight:bold;">●</div>
              <div>
                <strong>Project Manager Shortage Audit:</strong> Shortage quantity marked ${appr.approval_status}. Approved: ${appr.approved_quantity} ${req.unit}.
                <div style="font-style: italic; color: var(--text-subtitle); margin-top:2px;">"${appr.approval_comment}"</div>
                <div style="font-size:10px; color: var(--text-muted);">${new Date(appr.approved_at).toLocaleString()}</div>
              </div>
            </div>
          ` : ''}
          
          <!-- Timeline point 4: Procurement PO -->
          ${proc ? `
            <div style="display: flex; gap: 12px; font-size:12.5px;">
              <div style="color: var(--color-inprogress); font-weight:bold;">●</div>
              <div>
                <strong>Procurement PO Issued:</strong> Generated purchase order ${proc.po_number}. Expected delivery date: ${proc.expected_delivery_date}. Status: <strong>${proc.procurement_status}</strong>.
                <div style="font-size:10px; color: var(--text-muted);">${new Date(proc.created_at).toLocaleString()}</div>
              </div>
            </div>
          ` : ''}
          
          <!-- Timeline point 5: Goods Receipt -->
          ${grn ? `
            <div style="display: flex; gap: 12px; font-size:12.5px;">
              <div style="color: var(--color-approved); font-weight:bold;">●</div>
              <div>
                <strong>Goods Received Note (GRN):</strong> Store received challan ${grn.challan_number}. Received quantity: ${grn.delivered_quantity} ${req.unit}. Quality check: <strong>${grn.quality_status}</strong>.
                <div style="font-style: italic; color: var(--text-subtitle); margin-top:2px;">"${grn.comments}"</div>
                <div style="font-size:10px; color: var(--text-muted);">${new Date(grn.received_date).toLocaleString()}</div>
              </div>
            </div>
          ` : ''}
          
          <!-- Timeline point 6: Invoices & Payment -->
          ${invoice ? `
            <div style="display: flex; gap: 12px; font-size:12.5px;">
              <div style="color: var(--color-approved); font-weight:bold;">●</div>
              <div>
                <strong>Finance Audit & Invoices:</strong> Invoice matching processed (${invoice.matched_status}). Amount: ₹${invoice.invoice_amount.toLocaleString()}. Payment status: <strong>${invoice.payment_status}</strong>.
                <div style="font-style: italic; color: var(--text-subtitle); margin-top:2px;">"${invoice.finance_comment}"</div>
                <div style="font-size:10px; color: var(--text-muted);">${new Date(invoice.created_at).toLocaleString()}</div>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="action-btn" onclick="closeModal('request-details-modal')">Close Audit Details</button>
    </div>
  `;
  openModal("request-details-modal");
}

// ----------------------------------------------------
// 15. Initialisation Trigger On Page Load
// ----------------------------------------------------
window.onload = function() {
  renderApp();
};
