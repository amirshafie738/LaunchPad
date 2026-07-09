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

          <div className="card">
            {/*بخش بالایی کارت شامل تصویر*/}
            <div className="card-header-image">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK2QMwgNAH4RgeTidDL5CjKKaSkXSV1NRkshLG6MXdYA&s=10" className="user-avatar" />
            </div>

            {/* بخش پایینی شامل عنوان، جداکننده و توضیحات */}
            <div className="card-body-text">
              <h2 className="title">What do you get?</h2>
              <hr className="divider" />
              <ul className="hero-benefits">
                <li className="hero-benefit-item">✅ Access to professional marketing tools</li>
                <li className="hero-benefit-item">✅ 24-hour and free support</li>
                <li className="hero-benefit-item">✅ Detailed analytical reports of performance</li>
                <li className="hero-benefit-item">✅ No technical knowledge required</li>
              </ul>
            </div>
          </div>
        </div>
    </main>
  );
}
export default Main;
