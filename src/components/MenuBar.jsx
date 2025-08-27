"use client";
import { motion } from "framer-motion";
import { Settings, Notifications, Person } from "@mui/icons-material";
import { TiHome } from "react-icons/ti";
import { useTheme } from "@mui/material/styles";
import "./MenuBar.css";

const menuItems = [
  {
    icon: <TiHome size={24} />,
    label: "Home",
    href: "#",
    gradient:
      "radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(37,99,235,0.06) 50%, rgba(29,78,216,0) 100%)",
    iconColor: "#3b82f6",
  },
  {
    icon: <Notifications />,
    label: "Notifications",
    href: "#",
    gradient:
      "radial-gradient(circle, rgba(249,115,22,0.15) 0%, rgba(234,88,12,0.06) 50%, rgba(194,65,12,0) 100%)",
    iconColor: "#f97316",
  },
  {
    icon: <Settings />,
    label: "Settings",
    href: "#",
    gradient:
      "radial-gradient(circle, rgba(34,197,94,0.15) 0%, rgba(22,163,74,0.06) 50%, rgba(21,128,61,0) 100%)",
    iconColor: "#22c55e",
  },
  {
    icon: <Person />,
    label: "Profile",
    href: "#",
    gradient:
      "radial-gradient(circle, rgba(239,68,68,0.15) 0%, rgba(220,38,38,0.06) 50%, rgba(185,28,28,0) 100%)",
    iconColor: "#ef4444",
  },
];

const itemVariants = {
  initial: { rotateX: 0, opacity: 1 },
  hover: { rotateX: -90, opacity: 0 },
};

const backVariants = {
  initial: { rotateX: 90, opacity: 0 },
  hover: { rotateX: 0, opacity: 1 },
};

const glowVariants = {
  initial: { opacity: 0, scale: 0.8 },
  hover: {
    opacity: 1,
    scale: 2,
    transition: {
      opacity: { duration: 0.1, ease: "linear" },
      scale: { duration: 0.1, ease: "linear" },
    },
  },
};

const sharedTransition = {
  type: "tween",
  duration: 0.1,
  ease: "linear",
};
export function MenuBar() {
  const theme = useTheme();
  const isDarkTheme = theme.palette.mode === "dark";

  return (
    <motion.nav
      className={`menu-nav ${isDarkTheme ? "dark" : "light"}`}
      initial="initial"
      whileHover="hover"
    >
      <motion.div
        className={`nav-glow ${isDarkTheme ? "dark" : "light"}`}
        // variants={navGlowVariants}
      />
      <ul className="menu-list">
        {menuItems.map((item, index) => (
          <motion.li key={item.label} className="menu-item">
            <motion.div
              className="menu-item-container"
              whileHover="hover"
              initial="initial"
            >
              <motion.div
                className="item-glow"
                variants={glowVariants}
                style={{
                  background: item.gradient,
                }}
              />
              <motion.a
                href={item.href}
                className="menu-link front"
                variants={itemVariants}
                transition={sharedTransition}
              >
                <span
                  className="menu-icon"
                  style={{ "--hover-color": item.iconColor }}
                >
                  {item.icon}
                </span>
                <span className="menu-label">{item.label}</span>
              </motion.a>
              <motion.a
                href={item.href}
                className="menu-link back"
                variants={backVariants}
                transition={sharedTransition}
              >
                <span
                  className="menu-icon"
                  style={{ "--hover-color": item.iconColor }}
                >
                  {item.icon}
                </span>
                <span className="menu-label">{item.label}</span>
              </motion.a>
            </motion.div>
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  );
}
