import { IconType } from "react-icons";

import {
  HiArrowUpRight,
  HiOutlineLink,
  HiArrowTopRightOnSquare,
  HiEnvelope,
  HiCalendarDays,
  HiArrowRight,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineDocument,
  HiOutlineGlobeAsiaAustralia,
  HiOutlineRocketLaunch,
  HiXMark,
  HiOutlineClipboardDocument,
  HiCheck,
  HiChevronDown,
  HiChevronLeft,
  HiChevronRight,
} from "react-icons/hi2";

import {
  PiHouseDuotone,
  PiUserCircleDuotone,
  PiGridFourDuotone,
  PiBookBookmarkDuotone,
  PiImageDuotone,
} from "react-icons/pi";

import { SiJavascript, SiNextdotjs, SiFigma, SiSupabase, SiAmd } from "react-icons/si";

import {
  LuBot,
  LuMountain,
  LuGamepad2,
  LuClapperboard,
  LuGraduationCap,
  LuPresentation,
  LuHammer,
  LuTrophy,
  LuAward,
  LuCompass,
  LuZap,
  LuUsers,
} from "react-icons/lu";

import {
  FaDiscord,
  FaGithub,
  FaLinkedin,
  FaX,
  FaThreads,
  FaInstagram,
  FaXTwitter,
  FaFacebook,
  FaPinterest,
  FaWhatsapp,
  FaReddit,
  FaTelegram,
} from "react-icons/fa6";

export const iconLibrary = {
  arrowUpRight: HiArrowUpRight,
  arrowRight: HiArrowRight,
  email: HiEnvelope,
  globe: HiOutlineGlobeAsiaAustralia,
  person: PiUserCircleDuotone,
  grid: PiGridFourDuotone,
  book: PiBookBookmarkDuotone,
  openLink: HiOutlineLink,
  calendar: HiCalendarDays,
  home: PiHouseDuotone,
  gallery: PiImageDuotone,
  discord: FaDiscord,
  eye: HiOutlineEye,
  eyeOff: HiOutlineEyeSlash,
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaX,
  twitter: FaXTwitter,
  threads: FaThreads,
  arrowUpRightFromSquare: HiArrowTopRightOnSquare,
  document: HiOutlineDocument,
  rocket: HiOutlineRocketLaunch,
  javascript: SiJavascript,
  nextjs: SiNextdotjs,
  supabase: SiSupabase,
  figma: SiFigma,
  facebook: FaFacebook,
  pinterest: FaPinterest,
  whatsapp: FaWhatsapp,
  reddit: FaReddit,
  telegram: FaTelegram,
  instagram: FaInstagram,
  close: HiXMark,
  copy: HiOutlineClipboardDocument,
  check: HiCheck,
  chevronDown: HiChevronDown,
  chevronLeft: HiChevronLeft,
  chevronRight: HiChevronRight,
  robot: LuBot,
  amd: SiAmd,
  film: LuClapperboard,
  graduation: LuGraduationCap,
  teach: LuPresentation,
  build: LuHammer,
  trophy: LuTrophy,
  award: LuAward,
  compass: LuCompass,
  zap: LuZap,
  users: LuUsers,
  mountain: LuMountain,
  gamepad: LuGamepad2,
} satisfies Record<string, IconType>;

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;

// Registers the names above with Once UI, so `<Icon name>` and every `icon`
// prop accept them and a typo is a type error.
declare module "@once-ui-system/core" {
  interface IconLibraryOverrides extends Record<IconName, true> {}
}
