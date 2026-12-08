/**
 * Ant Design theme: the single source for component colours, radius and typography.
 * Brand: gold (#d4af37) on black (#0a0a0a) and white. Keep in sync with the @theme tokens in index.css.
 */
export const BRAND_COLORS = {
  gold: '#d4af37', goldDark: '#b8901f', goldLight: '#ecc95b', goldBg: '#fdf9ec',
  ink: '#0a0a0a', ink800: '#141414', ink700: '#1f1f1f',
}

export const antdTheme = {
  cssVar: { key: 'ffp' },
  hashed: false,
  token: {
    colorPrimary: BRAND_COLORS.goldDark,
    colorLink: BRAND_COLORS.goldDark,
    colorLinkHover: BRAND_COLORS.gold,
    colorInfo: BRAND_COLORS.goldDark,
    colorSuccess: '#059669',
    colorError: '#dc2626',
    colorTextBase: BRAND_COLORS.ink,
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
    borderRadius: 12,
    borderRadiusLG: 16,
    borderRadiusSM: 8,
    controlHeight: 38,
    controlHeightLG: 44,
    controlHeightSM: 28,
    colorBorder: 'rgba(0,0,0,0.12)',
    colorBorderSecondary: 'rgba(0,0,0,0.06)',
    boxShadowTertiary: '0 8px 30px -12px rgba(0,0,0,0.12)',
  },
  components: {
    Button: {
      // Gold primary buttons with black text for contrast.
      colorPrimary: BRAND_COLORS.gold, colorPrimaryHover: '#e2b53a', colorPrimaryActive: BRAND_COLORS.goldDark,
      primaryColor: BRAND_COLORS.ink, primaryShadow: '0 8px 20px -10px rgba(212,175,55,0.8)',
      fontWeight: 600, borderRadius: 999, borderRadiusLG: 999, borderRadiusSM: 999, defaultShadow: 'none',
    },
    Layout: { siderBg: BRAND_COLORS.ink, headerBg: 'rgba(255,255,255,0.85)', bodyBg: '#fafafa', triggerBg: BRAND_COLORS.ink800, headerPadding: '0 24px', headerHeight: 64 },
    Menu: {
      darkItemBg: BRAND_COLORS.ink, darkSubMenuItemBg: BRAND_COLORS.ink, darkItemColor: '#a3a3a3', darkItemHoverColor: '#fff',
      darkItemHoverBg: 'rgba(255,255,255,0.05)', darkItemSelectedBg: 'rgba(212,175,55,0.12)', darkItemSelectedColor: BRAND_COLORS.goldLight,
      darkGroupTitleColor: '#737373', itemBorderRadius: 10, itemHeight: 30, itemMarginBlock: 1, itemMarginInline: 8, groupTitleFontSize: 10, groupTitleLineHeight: 1.2,
    },
    Table: { cellPaddingBlockMD: 10, cellPaddingInlineMD: 14, headerBg: BRAND_COLORS.ink, headerColor: BRAND_COLORS.goldLight, headerSortActiveBg: BRAND_COLORS.ink700, headerSortHoverBg: BRAND_COLORS.ink800, rowHoverBg: '#fdf9ec', headerSplitColor: 'transparent' },
    Card: { borderRadiusLG: 14, headerHeight: 48, headerPadding: 18, bodyPadding: 18, headerFontSize: 15 },
    Form: { verticalLabelPadding: '0 0 5px', labelFontSize: 13, itemMarginBottom: 0 },
    Statistic: { contentFontSize: 22, titleFontSize: 13 },
    Segmented: { itemSelectedBg: BRAND_COLORS.ink, itemSelectedColor: BRAND_COLORS.goldLight, trackBg: '#f0f0f0', borderRadius: 999, borderRadiusSM: 999 },
    Tag: { borderRadiusSM: 999 },
    Steps: { colorPrimary: BRAND_COLORS.gold },
    Progress: { defaultColor: BRAND_COLORS.gold },
    Rate: { starColor: BRAND_COLORS.gold },
    Switch: { colorPrimary: BRAND_COLORS.gold, colorPrimaryHover: '#e2b53a' },
    Anchor: { colorPrimary: BRAND_COLORS.goldDark },
    Collapse: { headerBg: '#fff', contentBg: '#fff' },
  },
}
