// oxlint-disable max-lines
import {
  ActionIcon,
  Button,
  colorsTuple,
  createTheme,
  Divider,
  Modal,
  MultiSelect,
  NavLink,
  NumberInput,
  PasswordInput,
  Select,
  Skeleton,
  Switch,
  Table,
  Textarea,
  TextInput,
  Tooltip,
  virtualColor,
} from '@mantine/core';

export const createAppTheme = () =>
  createTheme({
    scale: 1,
    fontSizes: {
      xxs: '10px',
    },
    spacing: {
      none: '0px',
      xxs: '2px',
      xs: '4px',
      sm: '8px',
      md: '12px',
      lg: '16px',
      xl: '24px',
      xxl: '32px',
      xxxl: '45px',
    },
    radius: {
      none: '0px',
      xxs: '2px',
      xs: '4px',
      sm: '8px',
      md: '12px',
      lg: '16px',
      xl: '24px',
      xxl: '32px',
    },

    colors: {
      primary: [''],
      blue: [
        '#E7F5FF',
        '#D0EBFF',
        '#A5D8FF',
        '#74C0FC',
        '#4DABF7',
        '#339AF0',
        '#228BE6',
        '#1C7ED6',
        '#1971C2',
        '#1864AB',
        '#1c6fbd6c',
      ],
      indigo: [
        '#EDF2FF',
        '#DBE4FF',
        '#BAC8FF',
        '#91A7FF',
        '#748FFC',
        '#5C7CFA',
        '#4C6EF5',
        '#4263EB',
        '#3B5BDB',
        '#364FC7',
        '#7780a77f',
      ],
      gray: [
        '#F8F9FA',
        '#F1F3F5',
        '#E9ECEF',
        '#DEE2E6',
        '#CED4DA',
        '#ADB5BD',
        '#868E96',
        '#495057',
        '#343A40',
        '#212529',
      ],
      dark: [
        '#C9C9C9',
        '#B8B8B8',
        '#828282',
        '#696969',
        '#424242',
        '#3B3B3B',
        '#2E2E2E',
        '#242424',
        '#1F1F1F',
        '#141414',
      ],
      red: [
        '#fddddf',
        '#EB9198',
        '#E16972',
        '#E16972',
        '#D75057',
        '#CE4040',
        '#BF3B3F',
        '#AB343D',
        '#972E3B',
        '#742435',
      ],
      teal: [
        '#E6FCF5',
        '#C3FAE8',
        '#96F2D7',
        '#63E6BE',
        '#38D9A9',
        '#20C997',
        '#12B886',
        '#0CA678',
        '#099268',
        '#087F5B',
      ],
      grape: [
        '#F8F0FC',
        '#F3D9FA',
        '#EEBEFA',
        '#E599F7',
        '#DA77F2',
        '#CC5DE8',
        '#BE4BDB',
        '#AE3EC9',
        '#9C36B5',
        '#862E9C',
      ],
      cyan: [
        '#E3FAFC',
        '#C5F6FA',
        '#99E9F2',
        '#66D9E8',
        '#3BC9DB',
        '#22B8CF',
        '#15AABF',
        '#1098AD',
        '#0C8599',
        '#0B7285',
        '#5BADB682',
      ],
      yellow: [
        '#FFF9DB',
        '#9b8d518b',
        '#FFF3BF',
        '#FFEC99',
        '#FFE066',
        '#FFD43B',
        '#FCC419',
        '#FAB005',
        '#F59F00',
        '#F08C00',
        '#E67700',
      ],
      violet: [
        '#F3F0FF',
        '#E5DBFF',
        '#D0BFFF',
        '#B197FC',
        '#9775FA',
        '#845EF7',
        '#7950F2',
        '#7048E8',
        '#6741D9',
        '#5F3DC4',
      ],
      pink: [
        '#FFF0F6',
        '#FFDEEB',
        '#FCC2D7',
        '#FAA2C1',
        '#F783AC',
        '#F06595',
        '#E64980',
        '#D6336C',
        '#C2255C',
        '#A61E4D',
        '#ad57757a',
      ],

      primaryAlphaLight: colorsTuple(`rgba(${p.alpha}, 0.07)`),
      primaryAlphaLightHover: colorsTuple(`rgba(${p.alpha}, 0.45)`),
      primaryAlphaDark: colorsTuple(`rgba(${p.alphaDark}, 0.20)`),
      primaryAlphaDarkHover: colorsTuple(`rgba(${p.alphaDark}, 0.77)`),
      textTitleLight: colorsTuple(p.base),
      textTitleDark: colorsTuple(p.titleDark),
      textDefaultLight: colorsTuple('#343A40'),
      textDefaultDark: colorsTuple('#E9ECEF'),
      textDimmedLight: colorsTuple('#495057'),
      textDimmedDark: colorsTuple('#e9ecef'),
      textLinkLight: colorsTuple('#5769A3'),
      textLinkDark: colorsTuple('#E7E9F2'),
      textPlaceholderLight: colorsTuple('#868E96'),
      textPlaceholderDark: colorsTuple('#C9C9C9'),
      textDisabledLight: colorsTuple('#ADB5BD'),
      textDisabledDark: colorsTuple('#878787'),
      textErrorLight: colorsTuple('#AB343D'),
      textErrorDark: colorsTuple('#E16972'),
      textWarningLight: colorsTuple('#F08C00'),
      textWarningDark: colorsTuple('#FFEC99'),
      textSuccessLight: colorsTuple('#099268'),
      textSuccessDark: colorsTuple('#63E6BE'),
      textGrayLight: colorsTuple('#495057'),
      textGrayDark: colorsTuple('#CED4DA'),
      bgDrawerLight: colorsTuple(p.drawerLight),
      bgDrawerDark: colorsTuple('#2E2E2E'),
      bgDefaultLight: colorsTuple('#FFFFFF'),
      bgDefaultDark: colorsTuple('#343A40'),
      bgDefaultHoverLight: colorsTuple(p.filledHoverLight),
      bgDefaultHoverDark: colorsTuple(p.filledHoverDark),
      bgDisabledLight: colorsTuple('#E9ECEF'),
      bgDisabledDark: colorsTuple('#2E2E2E'),
      bgPrimaryFilledLight: colorsTuple(p.base1),
      bgPrimaryFilledDark: colorsTuple(p.filledDark),
      bgPrimaryFilled1Dark: colorsTuple(p.filled1Dark),
      bgPrimaryFilledHoverLight: colorsTuple(p.filledHoverLight),
      bgPrimaryFilledHoverDark: colorsTuple(p.filledHoverDark),
      bgWarningFilledLight: colorsTuple('#FAB005'),
      bgWarningFilledDark: colorsTuple('#F08C00'),
      bgWarningFilledHoverLight: colorsTuple('#F59F00'),
      bgWarningFilledHoverDark: colorsTuple('#E67700'),
      bgSuccessFilledLight: colorsTuple('#12B886'),
      bgSuccessFilledDark: colorsTuple('#099268'),
      bgSuccessFilledHoverLight: colorsTuple('#0CA678'),
      bgSuccessFilledHoverDark: colorsTuple('#099268'),
      bgErrorFilledLight: colorsTuple('#BF3B3F'),
      bgErrorFilledDark: colorsTuple('#972E3B'),
      bgErrorFilledHoverLight: colorsTuple('#AB343D'),
      bgErrorFilledHoverDark: colorsTuple('#742435'),
      bgGrayFilledLight: colorsTuple('#868E96'),
      bgGrayFilledDark: colorsTuple('#343A40'),
      bgGrayFilledHoverLight: colorsTuple('#495057'),
      bgGrayFilledHoverDark: colorsTuple('#212529'),
      borderDefaultLight: colorsTuple('#DEE2E6'),
      borderDefaultDark: colorsTuple('#495057'),
      borderPrimaryLight: colorsTuple(p.borderLight),
      borderPrimaryDark: colorsTuple(p.borderDark),
      borderSuccessLight: colorsTuple('#12B886'),
      borderSuccessDark: colorsTuple('#63E6BE'),
      borderErrorLight: colorsTuple('#BF3B3F'),
      borderErrorDark: colorsTuple('#E16972'),
      borderGrayLight: colorsTuple('#868E96'),
      borderGrayDark: colorsTuple('#DEE2E6'),
      borderWarningLight: colorsTuple('#F08C00'),
      borderWarningDark: colorsTuple('#FCC419'),
      blackLight: colorsTuple('#000000'),
      blackDark: colorsTuple('#FFFFFF'),
      whiteLight: colorsTuple('#F8F9FA'),
      whiteDark: colorsTuple('#FFFFFF'),

      //NEUTRAL
      black: virtualColor({
        name: 'black',
        light: 'blackLight',
        dark: 'blackDark',
      }),
      white: virtualColor({
        name: 'white',
        light: 'whiteLight',
        dark: 'whiteDark',
      }),

      //TEXT
      textTitle: virtualColor({
        name: 'textTitle',
        light: 'textTitleLight',
        dark: 'textTitleDark',
      }),
      textDefault: virtualColor({
        name: 'textDefault',
        light: 'textDefaultLight',
        dark: 'textDefaultDark',
      }),
      textDimmed: virtualColor({
        name: 'textDimmed',
        light: 'textDimmedLight',
        dark: 'textDimmedDark',
      }),
      textLink: virtualColor({
        name: 'textLink',
        light: 'textLinkLight',
        dark: 'textLinkDark',
      }),
      textPlaceholder: virtualColor({
        name: 'textPlaceholder',
        light: 'textPlaceholderLight',
        dark: 'textPlaceholderDark',
      }),
      textDisabled: virtualColor({
        name: 'textDisabled',
        light: 'textDisabledLight',
        dark: 'textDisabledDark',
      }),
      textError: virtualColor({
        name: 'textError',
        light: 'textErrorLight',
        dark: 'textErrorDark',
      }),
      textWarning: virtualColor({
        name: 'textWarning',
        light: 'textWarningLight',
        dark: 'textWarningDark',
      }),
      textSuccess: virtualColor({
        name: 'textSuccess',
        light: 'textSuccessLight',
        dark: 'textSuccessDark',
      }),
      textGray: virtualColor({
        name: 'textGray',
        light: 'textGrayLight',
        dark: 'textGrayDark',
      }),

      //BACKGROUND
      bgDrawer: virtualColor({
        name: 'bgDrawer',
        light: 'bgDrawerLight',
        dark: 'bgDrawerDark',
      }),
      bgDefault: virtualColor({
        name: 'bgDefault',
        light: 'bgDefaultLight',
        dark: 'bgDefaultDark',
      }),
      bgDefaultHover: virtualColor({
        name: 'bgDefaultHover',
        light: 'bgDefaultHoverLight',
        dark: 'bgDefaultHoverDark',
      }),
      bgDisabled: virtualColor({
        name: 'bgDisabled',
        light: 'bgDisabledLight',
        dark: 'bgDisabledDark',
      }),
      bgPrimaryFilled: virtualColor({
        name: 'bgPrimaryFilled',
        light: 'bgPrimaryFilledLight',
        dark: 'bgPrimaryFilledDark',
      }),
      bgPrimaryFilled1: virtualColor({
        name: 'bgPrimaryFilled1',
        light: 'bgPrimaryFilledLight',
        dark: 'bgPrimaryFilled1Dark',
      }),
      bgPrimaryFilledHover: virtualColor({
        name: 'bgPrimaryFilledHover',
        light: 'bgPrimaryFilledHoverLight',
        dark: 'bgPrimaryFilledHoverDark',
      }),
      bgPrimaryLight: virtualColor({
        name: 'bgPrimaryLight',
        light: 'primaryAlphaLight',
        dark: 'primaryAlphaDark',
      }),
      bgPrimaryLightHover: virtualColor({
        name: 'bgPrimaryLightHover',
        light: 'primaryAlphaLightHover',
        dark: 'primaryAlphaDarkHover',
      }),

      bgWarningFilled: virtualColor({
        name: 'bgWarningFilled',
        light: 'bgWarningFilledLight',
        dark: 'bgWarningFilledDark',
      }),
      bgWarningFilledHover: virtualColor({
        name: 'bgWarningFilledHover',
        light: 'bgWarningFilledHoverLight',
        dark: 'bgWarningFilledHoverDark',
      }),
      bgSuccessFilled: virtualColor({
        name: 'bgSuccessFilled',
        light: 'bgSuccessFilledLight',
        dark: 'bgSuccessFilledDark',
      }),
      bgSuccessFilledHover: virtualColor({
        name: 'bgSuccessFilledHover',
        light: 'bgSuccessFilledHoverLight',
        dark: 'bgSuccessFilledHoverDark',
      }),
      bgErrorFilled: virtualColor({
        name: 'bgErrorFilled',
        light: 'bgErrorFilledLight',
        dark: 'bgErrorFilledDark',
      }),
      bgErrorFilledHover: virtualColor({
        name: 'bgErrorFilledHover',
        light: 'bgErrorFilledHoverLight',
        dark: 'bgErrorFilledHoverDark',
      }),
      bgGrayFilled: virtualColor({
        name: 'bgGrayFilled',
        light: 'bgGrayFilledLight',
        dark: 'bgGrayFilledDark',
      }),
      bgGrayFilledHover: virtualColor({
        name: 'bgGrayFilledHover',
        light: 'bgGrayFilledHoverLight',
        dark: 'bgGrayFilledHoverDark',
      }),

      //BORDER
      borderDefault: virtualColor({
        name: 'borderDefault',
        light: 'borderDefaultLight',
        dark: 'borderDefaultDark',
      }),
      borderPrimary: virtualColor({
        name: 'borderPrimary',
        light: 'borderPrimaryLight',
        dark: 'borderPrimaryDark',
      }),
      borderSuccess: virtualColor({
        name: 'borderSuccess',
        light: 'borderSuccessLight',
        dark: 'borderSuccessDark',
      }),
      borderError: virtualColor({
        name: 'borderError',
        light: 'borderErrorLight',
        dark: 'borderErrorDark',
      }),
      borderGray: virtualColor({
        name: 'borderGray',
        light: 'borderGrayLight',
        dark: 'borderGrayDark',
      }),
      borderWarning: virtualColor({
        name: 'borderWarning',
        light: 'borderWarningLight',
        dark: 'borderWarningDark',
      }),
    },
    primaryColor: 'primary',
    primaryShade: {
      light: 6,
      dark: 5,
    },
    fontFamily: "'Inter Variable', sans-serif",
    headings: {
      sizes: {
        h1: {
          fontWeight: 'bold',
        },
        h2: {
          fontWeight: 'bold',
        },
        h3: {
          fontWeight: 'bold',
        },
        h4: {
          fontWeight: 'bold',
        },
        h5: {
          fontWeight: 'bold',
        },
        h6: {
          fontWeight: 'bold',
        },
      },
      fontWeight: 'bold',
    },
    other: {
      padding: {
        '3xs': '4px',
        xxs: '8px',
        xs: '12px',
        sm: '16px',
        md: '20px',
        lg: '24px',
        xl: '32px',
      },
    },
    defaultRadius: 'sm',
    components: {
      Divider: Divider.extend({
        styles: {
          root: {
            '--divider-color':
              'light-dark(var(--mantine-color-gray-3), var(--mantine-color-dark-5))',
          },
        },
      }),
      Skeleton: Skeleton.extend({
        classNames: {
          root: 'skeleton-root',
        },
      }),
      Tooltip: Tooltip.extend({
        defaultProps: {
          withArrow: true,
          bdrs: 'xs',
        },
      }),
      Table: Table.extend({
        styles: {
          td: {
            maxWidth: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          },
          th: {
            maxWidth: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          },
        },
      }),
      TextInput: TextInput.extend({
        defaultProps: {
          size: 'sm',
          autoComplete: 'new-password',
        },
      }),
      Textarea: Textarea.extend({
        defaultProps: {
          size: 'sm',
          autoComplete: 'new-password',
        },
      }),
      NumberInput: NumberInput.extend({
        defaultProps: {
          size: 'sm',
          autoComplete: 'new-password',
        },
      }),
      PasswordInput: PasswordInput.extend({
        defaultProps: {
          size: 'sm',
        },
      }),
      Select: Select.extend({
        defaultProps: {
          size: 'sm',
          color: 'bgPrimaryFilled',
        },
      }),
      Modal: Modal.extend({
        defaultProps: {
          closeOnClickOutside: false,
        },
      }),
      MultiSelect: MultiSelect.extend({
        defaultProps: {
          size: 'sm',
          color: 'bgPrimaryFilled',
          maxDropdownHeight: 100,
        },
      }),
      Switch: Switch.extend({
        defaultProps: {
          size: 'sm',
          withThumbIndicator: false,
          color: 'bgSuccessFilled',
        },
      }),
      NavLink: NavLink.extend({
        vars: () => ({
          root: {
            '--nl-hover':
              'light-dark(var(--mantine-color-primaryAlphaLight-0), var(--mantine-color-primaryAlphaDark-0))',

            '--nl-bg':
              'light-dark(var(--mantine-color-primaryAlphaLight-0), var(--mantine-color-primaryAlphaDark-0))',
            '--nl-radius': isbuffetti
              ? 'var(--mantine-radius-sm)'
              : 'var(--mantine-radius-xl)',
          },
          children: {},
        }),
        styles: {
          label: {
            color: 'var(--mantine-color-textLink-0)',
          },
          section: {
            color:
              'light-dark(var(--mantine-color-primary-4), var(--mantine-color-primary-2))',
          },
        },
        defaultProps: {
          bdrs: 'sm',
        },
      }),
      Button: Button.extend({
        defaultProps: {
          size: 'xs',
          color: 'bgPrimaryFilled',
          bdrs: 'xs',
        },
      }),
      ActionIcon: ActionIcon.extend({
        defaultProps: {
          size: 'sm',
          variant: 'subtle',
        },
      }),
    },
  });
