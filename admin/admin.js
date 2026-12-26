
const STORAGE_KEY = "dreamwishCustomers";

const customerForm = document.getElementById("customerForm");
const customerList = document.getElementById("customerList");
const searchCustomer = document.getElementById("searchCustomer");

const customerModal = document.getElementById("customerModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

let editingCustomerId = null;


// GET CUSTOMERS

function getCustomers() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        const customers = data ? JSON.parse(data) : [];

        return Array.isArray(customers) ? customers : [];

    } catch (error) {
        console.error(error);
        return [];
    }
}


// SAVE CUSTOMERS

function saveCustomers(customers) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(customers)
        );

        return true;

    } catch (error) {
        alert("Unable to save customer data.");
        console.error(error);
        return false;
    }
}


// STATISTICS

function updateStatistics() {

    const customers = getCustomers();

    document.getElementById("totalCustomers").textContent =
        customers.length;

    document.getElementById("totalWebsites").textContent =
        customers.filter(c => c.status === "Published").length;

    document.getElementById("totalOrders").textContent =
        customers.length;
}


// SAFE ELEMENT CREATION

function createElement(tag, className, text) {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}


// DISPLAY CUSTOMERS

function displayCustomers(searchText = "") {

    const customers = getCustomers();

    customerList.replaceChildren();

    const searchValue = searchText.toLowerCase().trim();

    const filteredCustomers = customers.filter(customer => {

        return (
            (customer.customerName || "").toLowerCase().includes(searchValue) ||
            (customer.recipientName || "").toLowerCase().includes(searchValue) ||
            (customer.occasion || "").toLowerCase().includes(searchValue)
        );
    });

    if (filteredCustomers.length === 0) {

        const empty = createElement("div", "empty-state");

        empty.append(
            createElement("div", "empty-icon", "✧"),
            createElement(
                "h3",
                "",
                searchText ? "No matching customers found" : "No customers yet"
            ),
            createElement(
                "p",
                "",
                "Add your first customer to get started."
            )
        );

        customerList.appendChild(empty);
        return;
    }

    filteredCustomers.reverse().forEach(customer => {

        const card = createElement("div", "customer-card");

        const details = createElement("div", "customer-details");

        const avatar = createElement(
            "div",
            "customer-avatar",
            (customer.customerName || "C").trim().charAt(0).toUpperCase()
        );

        const info = createElement("div");

        info.append(
            createElement("h3", "", customer.customerName || "Unnamed"),
            createElement("p", "", "For: " + (customer.recipientName || "Not specified"))
        );

        details.append(avatar, info);

        const meta = createElement("div", "customer-meta");

        meta.append(
            createElement("span", "occasion-badge", customer.occasion || "Other"),
            createElement("span", "status-badge", customer.status || "Draft"),
            createElement("span", "customer-date", customer.date || "")
        );

        const actions = createElement("div", "customer-actions");

        const viewBtn = createElement("button", "action-btn view-btn", "View");
        const editBtn = createElement("button", "action-btn edit-btn", "Edit");
        const deleteBtn = createElement("button", "action-btn delete-btn", "Delete");

        viewBtn.type = editBtn.type = deleteBtn.type = "button";

        viewBtn.addEventListener("click", () => viewCustomer(customer.id));

        editBtn.addEventListener("click", () => editCustomer(customer.id));

        deleteBtn.addEventListener("click", () => deleteCustomer(customer.id));

        actions.append(viewBtn, editBtn, deleteBtn);

        card.append(details, meta, actions);

        customerList.appendChild(card);
    });
}


// VIEW CUSTOMER

function viewCustomer(id) {

    const customer = getCustomers().find(c => c.id === id);

    if (!customer) return;

    modalTitle.textContent = "Customer Information";

    modalBody.replaceChildren();

    const fields = [
        ["Customer Name", customer.customerName],
        ["Recipient Name", customer.recipientName],
        ["Occasion", customer.occasion],
        ["Special Message", customer.specialMessage],
        ["Status", customer.status],
        ["Date", customer.date],
        ["Photos", (customer.photos || []).join(", ") || "No photos"],
        ["Videos", (customer.videos || []).join(", ") || "No videos"],
        ["Music", (customer.music || []).join(", ") || "No music"]
    ];

    fields.forEach(([label, value]) => {

        const group = createElement("div", "detail-group");

        group.append(
            createElement("label", "", label),
            createElement("p", "", value || "Not provided")
        );

        modalBody.appendChild(group);
    });

    customerModal.classList.add("show");
}


// EDIT CUSTOMER

function editCustomer(id) {

    const customer = getCustomers().find(c => c.id === id);

    if (!customer) return;

    editingCustomerId = id;

    modalTitle.textContent = "Edit Customer";

    modalBody.innerHTML = `
        <form id="editCustomerForm" class="modal-form">

            <div class="detail-group">
                <label>Customer Name</label>
                <input type="text" id="editName" required>
            </div>

            <div class="detail-group">
                <label>Recipient Name</label>
                <input type="text" id="editRecipient" required>
            </div>

            <div class="detail-group">
                <label>Occasion</label>
                <select id="editOccasion" required>
                    <option value="Birthday">Birthday</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Friendship">Friendship</option>
                    <option value="Lovers">Lovers Special</option>
                </select>
            </div>

            <div class="detail-group">
                <label>Special Message</label>
                <textarea id="editMessage" rows="4"></textarea>
            </div>

            <div class="modal-footer">
                <button type="button" class="cancel-btn" id="cancelEdit">
                    Cancel
                </button>

                <button type="submit" class="primary-btn">
                    Save Changes
                </button>
            </div>

        </form>
    `;

    document.getElementById("editName").value = customer.customerName || "";
    document.getElementById("editRecipient").value = customer.recipientName || "";
    document.getElementById("editOccasion").value = customer.occasion || "Birthday";
    document.getElementById("editMessage").value = customer.specialMessage || "";

    document.getElementById("cancelEdit").addEventListener("click", closeCustomerModal);

    document.getElementById("editCustomerForm").addEventListener("submit", function(event) {

        event.preventDefault();

        const customers = getCustomers();

        const index = customers.findIndex(c => c.id === editingCustomerId);

        if (index === -1) return;

        customers[index].customerName =
            document.getElementById("editName").value.trim();

        customers[index].recipientName =
            document.getElementById("editRecipient").value.trim();

        customers[index].occasion =
            document.getElementById("editOccasion").value;

        customers[index].specialMessage =
            document.getElementById("editMessage").value.trim();

        if (saveCustomers(customers)) {

            alert("Customer updated successfully!");

            closeCustomerModal();

            updateStatistics();
            displayCustomers(searchCustomer.value);
        }
    });

    customerModal.classList.add("show");
}


// DELETE CUSTOMER

function deleteCustomer(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this customer?"
    );

    if (!confirmed) return;

    const customers = getCustomers();

    const updatedCustomers = customers.filter(c => c.id !== id);

    if (saveCustomers(updatedCustomers)) {

        alert("Customer deleted successfully!");

        updateStatistics();
        displayCustomers(searchCustomer.value);
    }
}


// CLOSE MODAL

function closeCustomerModal() {

    customerModal.classList.remove("show");

    modalBody.replaceChildren();

    editingCustomerId = null;
}

closeModal.addEventListener("click", closeCustomerModal);

customerModal.addEventListener("click", function(event) {

    if (event.target === customerModal) {
        closeCustomerModal();
    }
});


// ADD CUSTOMER

customerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const customerName =
        document.getElementById("customerName").value.trim();

    const recipientName =
        document.getElementById("recipientName").value.trim();

    const occasion =
        document.getElementById("occasion").value;

    const specialMessage =
        document.getElementById("specialMessage").value.trim();

    const photos =
        document.getElementById("customerPhotos").files;

    const videos =
        document.getElementById("customerVideos").files;

    const music =
        document.getElementById("customerMusic").files;

    if (!customerName || !recipientName || !occasion) {
        alert("Please fill in all required fields.");
        return;
    }

    const newCustomer = {

        id: Date.now().toString(),

        customerName,
        recipientName,
        occasion,
        specialMessage,

        photos: Array.from(photos).map(file => file.name),
        videos: Array.from(videos).map(file => file.name),
        music: Array.from(music).map(file => file.name),

        date: new Date().toLocaleDateString("en-IN"),

        status: "Draft"
    };

    const customers = getCustomers();

    customers.push(newCustomer);

    if (saveCustomers(customers)) {

        customerForm.reset();

        updateStatistics();

        displayCustomers(searchCustomer.value);

        alert("Customer added successfully!");
    }
});


// SEARCH

searchCustomer.addEventListener("input", function() {

    displayCustomers(this.value);
});


// INITIAL LOAD

function loadDashboard() {

    updateStatistics();

    displayCustomers();
}

loadDashboard();
