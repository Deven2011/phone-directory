import React from "react";

function PhoneDirectory({
  formRef,
  nameRef,
  phoneRef,
  addressRef,
  handleAdd,
  tableBodyRef,
  validationRef,
}) {
  return (
    <div style={{ width: "70%", margin: "0 auto", textAlign: "center" }}>
      <form ref={formRef} onSubmit={handleAdd}>
        <div style={{ marginBottom: "10px" }}>
          <input
            ref={nameRef}
            type="text"
            placeholder="Name"
            style={{
              width: "25%",
              marginRight: "10px",
              padding: "6px",
              borderRadius: "5px",
              border: "1px solid gray",
            }}
          />
          <input
            ref={phoneRef}
            type="text"
            placeholder="Phone"
            style={{
              width: "25%",
              marginRight: "10px",
              padding: "6px",
              borderRadius: "5px",
              border: "1px solid gray",
            }}
          />
          <input
            ref={addressRef}
            type="text"
            placeholder="Address"
            style={{
              width: "25%",
              padding: "6px",
              borderRadius: "5px",
              border: "1px solid gray",
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            background: "#007bff",
            color: "white",
            padding: "8px 25px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </form>

      <p ref={validationRef} style={{ color: "red", fontWeight: "bold" }}></p>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          marginTop: "20px",
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead style={{ backgroundColor: "#f0f0f0" }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody ref={tableBodyRef}></tbody>
      </table>
    </div>
  );
}

export default PhoneDirectory;
