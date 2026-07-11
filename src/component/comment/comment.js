import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./comment.css";
import "swiper/css/pagination";

const sliders = [
  {
    id: 1,
    name: "Denny Hilguston",
    username: "@denny.hill",
    image: "https://i.pravatar.cc/100?img=11",
    text: "I know in real-time where the money is spent, and I don't have to lend out the company's credit card anymore. What a relief!"
  },
  {
    id: 2,
    name: "Vani Pandey",
    username: "@vani.pandey",
    image: "https://i.pravatar.cc/100?img=32",
    text: "VISUALS are much better. The improvements in optics and resolution are much more than a modern console generation leap."
  },
  {
    id: 3,
    name: "Milly Singh",
    username: "@milly.singh",
    image: "https://i.pravatar.cc/100?img=21",
    text: "I can actually see the improvement in the graphics, not having the external sensors is a big plus."
  },
  {
    id: 4,
    name: "John Carter",
    username: "@john.carter",
    image: "https://i.pravatar.cc/100?img=15",
    text: "The dashboard is incredibly easy to use and saves us a lot of time every day."
  },
  {
    id: 5,
    name: "Emily Stone",
    username: "@emily.stone",
    image: "https://i.pravatar.cc/100?img=48",
    text: "Fantastic experience from day one. Everything feels smooth and polished."
  },
  {
    id: 6,
    name: "Michael Ross",
    username: "@michael.ross",
    image: "https://i.pravatar.cc/100?img=61",
    text: "Customer support is responsive and the reporting system is exactly what we needed."
  },
];

function Comment() {
  return (
    <section className="slider-section">
      <div className="container">

        <h2>What our clients say</h2>

        <p className="subtitle">
          See what our customers say about us. Their feedback helps us improve
          every day.
        </p>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={25}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1100: {
              slidesPerView: 3,
            },
          }}
        >
          {sliders.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="slider-card">

                <div className="rating">
                  ★★★★★
                </div>

                <p className="comment">
                  "{item.text}"
                </p>

                <div className="user">

                  <img src={item.image}/>

                  <div>
                    <h4>{item.name}</h4>
                    <span>{item.username}</span>
                  </div>

                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}

export default Comment