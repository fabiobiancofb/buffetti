import '@mantine/core';
import type { DefaultMantineColor, MantineSize } from '@mantine/core';

declare module '@mantine/core' {
  interface MantineThemeSizesOverride {
    spacing: Record<'none' | 'xxs' | 'xxl' | MantineSize, string>;
  }
  interface MantineThemeRadiusOverride {
    radius: Record<'none' | 'xxs' | 'xxl' | MantineSize, string>;
  }

  type TextColors =
    | 'textTitle'
    | 'textDefault'
    | 'textDimmed'
    | 'textLink'
    | 'textPlaceholder'
    | 'textDisabled'
    | 'textError'
    | 'textWarning'
    | 'textSuccess'
    | 'textGray';

  type BackgroundColors =
    | 'bgDrawer'
    | 'bgDefault'
    | 'bgDefaultHover'
    | 'bgDisabled'
    | 'bgPrimaryLight'
    | 'bgPrimaryLightHover'
    | 'bgPrimaryFilled'
    | 'bgPrimaryFilledHover'
    | 'bgWarningFilled'
    | 'bgWarningFilledHover'
    | 'bgSuccessFilled'
    | 'bgSuccessFilledHover'
    | 'bgErrorFilled'
    | 'bgErrorFilledHover'
    | 'bgGrayFilled'
    | 'bgGrayFilledHover';

  type BorderColors =
    | 'borderDefault'
    | 'borderPrimary'
    | 'borderSuccess'
    | 'borderError'
    | 'borderGray'
    | 'borderWarning';

  type NeutralColors = 'black' | 'white';
  type CustomColors =
    | 'primary'
    | TextColors
    | BackgroundColors
    | BorderColors
    | NeutralColors;

  export interface MantineThemeColorsOverride {
    colors: Record<DefaultMantineColor | CustomColors, MantineColorsTuple>;
  }
}
