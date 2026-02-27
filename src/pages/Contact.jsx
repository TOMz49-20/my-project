import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-hero">
      <h1 className="contact-title">CONTACT US</h1>

      <div className="contact-info">
        <p>📍 191 ถนนหัวกลม ต.สันทรายหลวง อ.สันทราย จ.เชียงใหม่</p>
        <p>📞 911</p>
        <p>📧 super@winkiestore.com</p>
      </div>

      <button className="contact-btn">ติดต่อเลยตอนนี้</button>
    </div>
  );
};

export default Contact;