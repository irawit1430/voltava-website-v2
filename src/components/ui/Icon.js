/**
 * Icon: renders a lucide icon from its string name (data files store icon names as strings).
 * Props: name (string), size (px, default 20), strokeWidth (default 1.75), className, ...native svg props.
 * Static map on purpose (no wildcard import, so unused icons are tree-shaken). Unknown name -> null (+ console.warn in development).
 * Server-safe: no hooks, no "use client".
 */
import {
  Activity, AlertTriangle, ArrowRight, ArrowUpRight, Battery, BellRing, Bike, BookOpen, Boxes, Brain, Cable, Calendar, Check, ChevronDown,
  ChevronRight, CircuitBoard, Clock, Cloud, Coins, Compass, Cpu, Download, Eye, Factory, FlaskConical, Gauge, Globe, Home, Info, Layers,
  LayoutDashboard, Link as LinkIcon, Mail, MapPin, MessageCircle, Minus, Package, Phone, Plug, Plus, Radio, RefreshCw, Rocket, Shield,
  ShieldCheck, SlidersHorizontal, Smartphone, Sparkles, Sun, Target, Thermometer, Truck, UserRound, Webhook, Wrench, X, Zap,
} from "lucide-react";

export const ICONS = {
  Activity, AlertTriangle, ArrowRight, ArrowUpRight, Battery, BellRing, Bike, BookOpen, Boxes, Brain, Cable, Calendar, Check, ChevronDown,
  ChevronRight, CircuitBoard, Clock, Cloud, Coins, Compass, Cpu, Download, Eye, Factory, FlaskConical, Gauge, Globe, Home, Info, Layers,
  LayoutDashboard, Link: LinkIcon, Mail, MapPin, MessageCircle, Minus, Package, Phone, Plug, Plus, Radio, RefreshCw, Rocket, Shield,
  ShieldCheck, SlidersHorizontal, Smartphone, Sparkles, Sun, Target, Thermometer, Truck, UserRound, Webhook, Wrench, X, Zap,
};

export default function Icon({ name, size = 20, strokeWidth = 1.75, className = undefined, ...rest }) {
  const Cmp = ICONS[name];
  if (!Cmp) {
    if (process.env.NODE_ENV !== "production") console.warn(`[Icon] unknown icon name "${name}"`);
    return null;
  }
  // decorative by default; pass aria-label (and aria-hidden={false}) to make one meaningful
  return <Cmp size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" focusable="false" {...rest} />;
}
