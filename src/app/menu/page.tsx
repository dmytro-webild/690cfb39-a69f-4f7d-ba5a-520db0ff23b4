"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { UtensilsCrossed } from "lucide-react";

export default function MenuPage() {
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
            { name: "עלינו", id: "/" },
            { name: "ביקורות", id: "/" },
          ]}
          button={{
            text: "הזמן עכשיו",
            href: "#contact",
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          title="התפריט המלא שלנו"
          description="גלה את כל המנות המיוחדות שלנו - מבורגרים, עראיס, קרפצ'יו, עוף, שווארמה, וחמוצים ביתיים. כל מנה מוכנה בעבור לך בעיצוב טרי ובטעם אותנטי."
          tag="כל המנות"
          tagIcon={UtensilsCrossed}
          textboxLayout="default"
          useInvertedBackground={false}
          products={[
            {
              id: "1",
              name: "המבורגר עסיסי",
              price: "₪45",
              variant: "בחירת בשר אנגוס וטחינה",
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-veggie-burger-with-black-buns-cutting-board_23-2148784540.jpg?_wi=2",
              imageAlt: "המבורגר עסיסי",
            },
            {
              id: "2",
              name: "עראיס מיוחל",
              price: "₪38",
              variant: "בשר טחון עם תבלינים מרוקאיים",
              imageSrc: "http://img.b2bpic.net/free-photo/creative-composition-tasty-food_23-2148949081.jpg?_wi=2",
              imageAlt: "עראיס מיוחל",
            },
            {
              id: "3",
              name: "קרפצ'יו בשר",
              price: "₪52",
              variant: "בשר טרי עם שמן זית וביצים",
              imageSrc: "http://img.b2bpic.net/free-photo/red-cabbage-dish-wooden-plate_23-2148224118.jpg?_wi=2",
              imageAlt: "קרפצ'יו בשר",
            },
            {
              id: "4",
              name: "עוף קריספי",
              price: "₪42",
              variant: "כנפיים ודדים מטוגנים בזהב",
              imageSrc: "http://img.b2bpic.net/free-photo/crispy-chicken-drumsticks-grilled-kfc-style-with-crackers_114579-765.jpg?_wi=2",
              imageAlt: "עוף קריספי",
            },
            {
              id: "5",
              name: "שווארמה טבעונית",
              price: "₪28",
              variant: "ירקות עם תבלינים לבנוניים",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-tasty-wraps_1147-47.jpg?_wi=2",
              imageAlt: "שווארמה טבעונית",
            },
            {
              id: "6",
              name: "חמוצי הבית",
              price: "₪18",
              variant: "תערובת ירקות ותבלינים",
              imageSrc: "http://img.b2bpic.net/free-photo/jar-pickled-red-onions-white-background-concept-fermented-vegetarian-food_127032-3376.jpg?_wi=2",
              imageAlt: "חמוצי הבית",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          carouselMode="buttons"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/exterior-modern-buildings_1127-3169.jpg?_wi=2"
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
                  href: "/",
                },
                {
                  label: "גלריה",
                  href: "/",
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