"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { Star, UtensilsCrossed } from "lucide-react";

export default function GalleryPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="largeSmallSizeLargeTitles"
      background="noiseDiagonalGradient"
      cardStyle="gradient-mesh"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="רינגלבלום 13"
          navItems={[
            { name: "בית", id: "/" },
            { name: "תפריט", id: "/menu" },
            { name: "עלינו", id: "/about" },
            { name: "ביקורות", id: "/testimonials" },
          ]}
          button={{
            text: "הזמן עכשיו",
            href: "#contact",
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="גלריה - רינגלבלום 13"
          description="צפו בתמונות של המנות שלנו, האווירה בבר, ואורחים מרוצים. כל תמונה סיפור של חוויה משמעותית והנאה."
          tag="⭐ המקום הטובים בבאר שבע"
          tagIcon={Star}
          tagAnimation="slide-up"
          background={{
            variant: "noiseDiagonalGradient",
          }}
          kpis={[
            {
              value: "500+",
              label: "תמונות מהלקוחות",
            },
            {
              value: "4.9/5",
              label: "דירוג חזותי",
            },
            {
              value: "365",
              label: "ימים בשנה",
            },
          ]}
          enableKpiAnimation={true}
          buttons={[
            {
              text: "בחזרה לבית",
              href: "/",
            },
            {
              text: "צפה בתפריט",
              href: "/menu",
            },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/nightlife-people-having-fun-bars-clubs_23-2149088580.jpg?_wi=2"
          imageAlt="אווירה בבר רינגלבלום 13"
          mediaAnimation="blur-reveal"
          imagePosition="right"
        />
      </div>

      <div id="gallery-products" data-section="gallery-products">
        <ProductCardFour
          title="הגלריה - מנות בחזון"
          description="אסופה של התמונות הטובות ביותר של המנות שלנו מצולמות בתאורה מושלמת."
          tag="גלריה"
          tagIcon={UtensilsCrossed}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          products={[
            {
              id: "1",
              name: "המבורגר אומנותי",
              price: "₪45",
              variant: "תמונה מקצועית",
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-veggie-burger-with-black-buns-cutting-board_23-2148784540.jpg?_wi=3",
              imageAlt: "המבורגר עסיסי",
            },
            {
              id: "2",
              name: "עראיס מיוחד",
              price: "₪38",
              variant: "תצלום אווירה",
              imageSrc: "http://img.b2bpic.net/free-photo/creative-composition-tasty-food_23-2148949081.jpg?_wi=3",
              imageAlt: "עראיס מיוחל",
            },
            {
              id: "3",
              name: "קרפצ'יו עדין",
              price: "₪52",
              variant: "פרטים עדקים",
              imageSrc: "http://img.b2bpic.net/free-photo/red-cabbage-dish-wooden-plate_23-2148224118.jpg?_wi=3",
              imageAlt: "קרפצ'יו בשר",
            },
            {
              id: "4",
              name: "עוף זהוב",
              price: "₪42",
              variant: "זוהר משלם",
              imageSrc: "http://img.b2bpic.net/free-photo/crispy-chicken-drumsticks-grilled-kfc-style-with-crackers_114579-765.jpg?_wi=3",
              imageAlt: "עוף קריספי",
            },
            {
              id: "5",
              name: "שווארמה ירוקה",
              price: "₪28",
              variant: "ירקות טאטוביים",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-tasty-wraps_1147-47.jpg?_wi=3",
              imageAlt: "שווארמה טבעונית",
            },
            {
              id: "6",
              name: "חמוצים מעוצבים",
              price: "₪18",
              variant: "סידור קלאסי",
              imageSrc: "http://img.b2bpic.net/free-photo/jar-pickled-red-onions-white-background-concept-fermented-vegetarian-food_127032-3376.jpg?_wi=3",
              imageAlt: "חמוצי הבית",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          carouselMode="buttons"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="השאר בקשה עבור פטנט"
          description="אם יש לך תמונה מיוחדת או בקשה לעדכן את הגלריה, אנחנו הכי שמחים לשמוע."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "שמך",
              required: true,
            },
            {
              name: "email",
              type: "email",
              placeholder: "דוא\"ל",
              required: true,
            },
          ]}
          textarea={{
            name: "message",
            placeholder: "שתף את הבקשה שלך או תיאור התמונה שלך...",
            rows: 4,
            required: true,
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/close-up-friends-clinking-glasses_23-2149119639.jpg?_wi=2"
          imageAlt="אווירה קהילתית"
          mediaAnimation="blur-reveal"
          mediaPosition="right"
          buttonText="שלח בקשה"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/exterior-modern-buildings_1127-3169.jpg?_wi=4"
          imageAlt="חזית רינגלבלום 13"
          logoText="רינגלבלום 13"
          copyrightText="© 2025 רינגלבלום 13 בר | כל הזכויות שמורות"
          columns={[
            {
              title: "קישורים",
              items: [
                {
                  label: "בית",
                  href: "/",
                },
                {
                  label: "תפריט",
                  href: "/menu",
                },
                {
                  label: "על אודות",
                  href: "/about",
                },
                {
                  label: "גלריה",
                  href: "/gallery",
                },
              ],
            },
            {
              title: "יצירת קשר",
              items: [
                {
                  label: "רינגלבלום 13, באר שבע",
                  href: "https://maps.google.com/maps/place/Ringelblum+13,+Beersheba",
                },
                {
                  label: "052-279-6201",
                  href: "tel:+972522796201",
                },
                {
                  label: "שבת - ראשון 20:00-04:00",
                  href: "#",
                },
              ],
            },
            {
              title: "עקבו אחרינו",
              items: [
                {
                  label: "אינסטגרם",
                  href: "https://instagram.com",
                },
                {
                  label: "פייסבוק",
                  href: "https://facebook.com",
                },
                {
                  label: "טיקטוק",
                  href: "https://tiktok.com",
                },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}