import { Card, CardMedia, CardContent, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import boy from "../../assets/images/boy.png";

export const CardComponent = () => {
  return (
    <StyledCard>
      <StyledMedia component="img" image={boy} alt="Boy" />
      <CardContent>
        <TitleTypography>Data Engineer</TitleTypography>
        <DateTypography>2019-2020</DateTypography>
        <DescriptionTypography>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut...
        </DescriptionTypography>
      </CardContent>
    </StyledCard>
  );
};
const StyledCard = styled(Card)({
  maxWidth: 226, 
  borderRadius: "12px",
  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
});

const StyledMedia = styled(CardMedia)({
  height: 150, 
  objectFit: "contain",
});

const TitleTypography = styled(Typography)({
  fontSize: "18px", 
  fontWeight: 600,
  color: "#333",
});

const DateTypography = styled(Typography)({
  fontSize: "14px",
  color: "#777",
  margin: "4px 0",
});

const DescriptionTypography = styled(Typography)({
  fontSize: "12px",
  color: "#555",
});