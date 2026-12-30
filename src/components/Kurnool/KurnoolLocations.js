import React from "react";
import styles from "./Kurnool.module.css";

const LOCATIONS = [
  {
    name: "TX Hospitals, Uppal",
    href: "https://txhospitals.in/uppal/",
    image: "/assets/Kurnool/loc-uppal.jpg",
    alt: "TX Hospitals, Uppal building",
    city: "Uppal, Hyderabad",
    rating: "4.8",
  },
  {
    name: "TX Hospitals, Kachiguda",
    href: "https://txhospitals.in/kachiguda/",
    image: "/assets/Kurnool/loc-kachiguda.jpg",
    alt: "TX Hospitals, Kachiguda building",
    city: "Kachiguda, Hyderabad",
    rating: "4.5",
  },
  {
    name: "TX Hospitals, Banjara Hills",
    href: "https://txhospitals.in/banjara-hills/",
    image: "/assets/Kurnool/loc-banjara.jpg",
    alt: "TX Hospitals, Banjara Hills building",
    city: "Banjara Hills, Hyderabad",
    rating: "4.4",
  },
  {
    name: "TX Children Hospitals, Banjara Hills",
    href: "https://txhospitals.in/contact-us/",
    image: "/assets/Kurnool/loc-children.jpg",
    alt: "TX Children Hospitals, Banjara Hills building",
    city: "Banjara Hills, Hyderabad",
    rating: "4.6",
  },
  {
    name: "TX Hospitals, Miyapur",
    href: "https://txhospitals.in/miyapur/",
    image: "/assets/Kurnool/loc-miyapur.jpg",
    alt: "TX Hospitals, Miyapur building",
    city: "Miyapur, Hyderabad",
    rating: "4.8",
  },
];

export default function KurnoolLocations() {
  return (
    <section
      className={`${styles.band} ${styles.locationsSection}`}
      id="locations"
    >
      <div className={styles.w}>
        <div className={styles.head}>
          <h2>Our Locations</h2>
          <p>
            Find the world-class hospital nearest to you. TX Hospitals brings expert
            multispeciality care across Hyderabad.
          </p>
        </div>

        <ul className={styles.locs}>
          {LOCATIONS.map((loc) => (
            <li key={loc.name}>
              <a href={loc.href}>
                <img
                  src={loc.image}
                  width={247}
                  height={188}
                  loading="lazy"
                  alt={loc.alt}
                />
                <div>
                  <h3>{loc.name}</h3>
                  <p>
                    <svg className={styles.i} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {loc.city}
                  </p>
                  <b>
                    <svg className={styles.st} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2l3 6.500 7 .9-5.100 4.900 1.300 7L12 17.900 5.800 21.300l1.300-7L2 9.400l7-.9Z" />
                    </svg>
                    <span aria-label={`Rated ${loc.rating} out of 5`}>
                      {loc.rating}
                    </span>
                  </b>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
