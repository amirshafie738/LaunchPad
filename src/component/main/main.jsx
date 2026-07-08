import "./main.css";

function Main() {
  return (
    <main className="main">
      {/* سمت چپ main */}
      <div className="main__left">
        <h2 className="form-title">Start now</h2>

        <form id="trial-form">
          {/* ورودی نام  */}
          <label htmlFor=""> Full Name </label>
          <div className="input-wrapper">
            <input type="text" placeholder="Full Name" />
          </div>

          {/* ورودی ایمیل */}
          <label htmlFor=""> Email </label>
          <div className="input-wrapper">
            <input type="email" placeholder="Email" />
          </div>

          <button type="submit" className="submit-btn">
            Free registration
          </button>
          <p className="hero-form-note">
            Registration is completely free and no bank card required.
          </p>
        </form>
      </div>
      <div className="main__right">
      </div>
    </main>
  );
}
export default Main;
