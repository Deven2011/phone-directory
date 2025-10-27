import React, { useEffect, useRef } from "react";
import PhoneDirectory from "./PhoneDirectory";

function App() {
  const initialSubscribers = [
    { id: 1, name: "Amit Sharma", phone: "9876543210", address: "Delhi" },
    { id: 2, name: "Riya Mehta", phone: "9123456789", address: "Mumbai" },
  ];

  const formRef = useRef();
  const nameRef = useRef();
  const phoneRef = useRef();
  const addressRef = useRef();
  const validationRef = useRef();
  const tableBodyRef = useRef();
  let nextId = useRef(initialSubscribers.length + 1);

  useEffect(() => {
    initialSubscribers.forEach((sub) => appendRow(sub));
  }, []);

  const appendRow = (subscriber) => {
    const tbody = tableBodyRef.current;
    const row = tbody.insertRow();
    row.insertCell().innerText = subscriber.id;
    row.insertCell().innerText = subscriber.name;
    row.insertCell().innerText = subscriber.phone;
    row.insertCell().innerText = subscriber.address;

    const actionCell = row.insertCell();
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.style.background = "crimson";
    delBtn.style.color = "white";
    delBtn.style.border = "none";
    delBtn.style.padding = "5px 10px";
    delBtn.style.borderRadius = "5px";
    delBtn.onclick = () => tbody.removeChild(row);
    actionCell.appendChild(delBtn);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const name = nameRef.current.value.trim();
    const phone = phoneRef.current.value.trim();
    const address = addressRef.current.value.trim();

    if (!name || !phone || !address) {
      validationRef.current.innerText = "⚠️ Please fill all fields!";
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      validationRef.current.innerText = "⚠️ Phone must be 10 digits!";
      return;
    }

    validationRef.current.innerText = "";
    const newSubscriber = {
      id: nextId.current++,
      name,
      phone,
      address,
    };

    appendRow(newSubscriber);
    formRef.current.reset();
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <h2>📞 Phone Directory</h2>
      <PhoneDirectory
        formRef={formRef}
        nameRef={nameRef}
        phoneRef={phoneRef}
        addressRef={addressRef}
        handleAdd={handleAdd}
        tableBodyRef={tableBodyRef}
        validationRef={validationRef}
      />
    </div>
  );
}

export default App;
