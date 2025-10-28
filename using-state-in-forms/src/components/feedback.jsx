import { useState } from "react";

function FeedBack() {
    const [formData, setFormData] = useState({name: "", email: "", feedback: ""});
    const handleChange = (e) => {
        const {name, value} = e.target;
        console.log(`Updating ${name}:`, value);
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    return (
        <div style={{ textAlign: "left", marginTop: "20px", padding: "20px" }}>
            <h1 style={{color: "blue"}}>User Form</h1>
            <form>
                <label>
                    Name:
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </label>
                <br />
                <label>
                    Email:
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </label>
                <br/>
                <label>
                    FeedBack:
                    <textarea
                        // type="text"
                        name="feedback"
                        value={formData.feedback}
                        onChange={handleChange}
                    />
                </label>
            </form><br/>
            <p className={`char-counter ${formData.feedback.length > 200 ? "limit" : ""}`}>
              {formData.feedback.length}/200 characters
            </p>

            <button
              type="submit"
              className="submit-btn"
              disabled={!formData.name || !formData.email || !formData.feedback}
            >
              Submit
            </button>
            <p>Name: {formData.name}</p>
            <p>Email: {formData.email}</p>
            <p>FeedBack: {formData.feedback}</p>    
        </div>
    );
}

export default FeedBack;
