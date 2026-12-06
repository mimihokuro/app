import {
  Grid,
  Heading,
  HStack,
  Radio,
  RadioGroup,
  Stack,
  Text,
  useBreakpointValue,
  useToast,
} from "@chakra-ui/react";
import { useMemo, useState } from "react";
import { css } from "@emotion/react";
import NumberInputForm from "../../components/NumberInputForm";
import MainContentsHeading from "../../components/MainContentsHeading";
import ExecuteButton from "../../components/ExecuteButton";
import { FiRefreshCw } from "react-icons/fi";
import {
  ASPECT_OPTIONS,
  formatDimension,
  resolveAspectRatio,
} from "./aspectRatioUtils";

const WidthFromRatioAndHeight = () => {
  const [heightSize, setHeightSize] = useState(0);
  const [isSelectedOption, setIsSelectedOption] = useState("1");
  const [widthRatio, setWidthRatio] = useState(0);
  const [heightRatio, setHeightRatio] = useState(0);
  const [optionalRatioFlag, setOptionalRatioFlag] = useState(false);

  const toast = useToast();
  const toastPosition = useBreakpointValue({
    base: "bottom",
    md: "top",
  });

  const widthSize = useMemo(() => {
    if (heightSize <= 0) {
      return 0;
    }
    const ratio = resolveAspectRatio(isSelectedOption, widthRatio, heightRatio);
    if (!ratio) {
      return 0;
    }
    return formatDimension((heightSize / ratio.ratioH) * ratio.ratioW);
  }, [heightSize, isSelectedOption, widthRatio, heightRatio]);

  const handleInputNum = (func) => (valueString) => {
    const value = parseInt(valueString, 10);
    func(isNaN(value) ? 0 : value);
  };

  const handleOptionChange = (value) => {
    if (value === "9") {
      setOptionalRatioFlag(true);
    } else {
      setOptionalRatioFlag(false);
      setWidthRatio(0);
      setHeightRatio(0);
    }
    setIsSelectedOption(value);
  };

  const resetForm = () => {
    setHeightSize(0);
    setIsSelectedOption("1");
    setWidthRatio(0);
    setHeightRatio(0);
    setOptionalRatioFlag(false);

    toast({
      title: "計算条件をリセットしました",
      status: "info",
      duration: 1500,
      isClosable: true,
      position: toastPosition,
    });
  };

  return (
    <Stack>
      <Grid
        alignItems="start"
        justifyContent="space-between"
        direction={{ base: "column", sm: "row" }}
        gap={8}
        css={css`
          @container parent (min-width: 800px) {
            grid-template-columns: repeat(2, 1fr);
          }

          grid-template-columns: 1fr;
        `}
      >
        <Stack
          gap={6}
          p={6}
          border={"1px solid"}
          borderColor="colorGray"
          borderRadius={8}
        >
          <MainContentsHeading heading="数値入力" />
          <HStack flexWrap={"wrap"} placeItems={"start"} gap={6} width={"100%"}>
            <NumberInputForm
              id={"h-size"}
              label={"縦幅（px）"}
              value={heightSize}
              onChange={handleInputNum(setHeightSize)}
            />
            <Stack>
              <Text fontWeight={"500"}>計算する比率（例．横：縦＝16：9）</Text>
              <RadioGroup
                onChange={handleOptionChange}
                value={isSelectedOption}
                sx={{
                  "& input:checked + span": {
                    backgroundColor: "primary", // チェック時の背景色
                    borderColor: "primary", // チェック時のボーダー色
                  },
                  "& span": {
                    borderColor: "gray.400", // 未チェック時のボーダー色
                  },
                }}
              >
                <HStack gap={6} rowGap={4} flexWrap={"wrap"}>
                  {ASPECT_OPTIONS.map((option) => (
                    <Radio key={option.value} value={option.value}>
                      {option.label}
                    </Radio>
                  ))}
                </HStack>
              </RadioGroup>
            </Stack>
            {optionalRatioFlag && (
              <Stack>
                <Heading
                  as={"h3"}
                  pb={2}
                  fontSize={16}
                  borderBottom={"1px solid"}
                  borderBottomColor="colorGray"
                >
                  計算したい比率を入力してください
                </Heading>
                <HStack gap={2} placeItems={"start"}>
                  <NumberInputForm
                    id={"width-ratio"}
                    value={widthRatio}
                    onChange={handleInputNum(setWidthRatio)}
                  />
                  <Text as={"span"}>:</Text>
                  <NumberInputForm
                    id={"height-ratio"}
                    value={heightRatio}
                    onChange={handleInputNum(setHeightRatio)}
                  />
                </HStack>
              </Stack>
            )}
          </HStack>
          <Text fontSize="xs" color="colorGrayDark">
            ※ 数値や比率を入力・変更するとリアルタイムで自動計算されます。
          </Text>
          <ExecuteButton
            icon={<FiRefreshCw />}
            variant="outline"
            buttonFunc={resetForm}
            text="リセット"
          />
        </Stack>
        <Stack
          gap={4}
          p={6}
          border={"1px solid"}
          borderColor="colorGray"
          borderRadius={8}
        >
          <MainContentsHeading heading="計算結果" />
          <Text fontSize={28}>
            {widthSize} : {heightSize}
          </Text>
        </Stack>
      </Grid>
    </Stack>
  );
};

export default WidthFromRatioAndHeight;
