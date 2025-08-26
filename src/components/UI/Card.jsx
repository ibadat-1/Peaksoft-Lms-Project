import {
  Box,
  Card as MuiCard,
  CardContent,
  CardMedia,
  styled,
  Typography,
} from "@mui/material";
import { MeatBallsList } from "./MeatballsList";

export const Card = ({
  onNavigate,
  image,
  title,
  date,
  description,
  id,
  meatballs = [],
  onMeatBallsClick,
}) => {
  return (
    <Cards onClick={() => onNavigate(id)}>
      <ImageCard component="img" src={image} title={title} />
      <CardContent>
        <StyledBox>
          <Typography variant="h6" noWrap>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {date}
          </Typography>
        </StyledBox>
        <StyledDescription variant="body2">{description}</StyledDescription>
      </CardContent>
      <Wrapper>
        {meatballs.length > 0 && (
          <MeatBallsList items={meatballs} onClick={onMeatBallsClick} id={id} />
        )}
      </Wrapper>
    </Cards>
  );
};

export const CardWrapper = styled(Box)(() => ({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "flex-start",
  gap: "4px",
  maxWidth: "100%",
}));

const StyledBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "5px",
  minHeight: "32px",
}));

const ImageCard = styled(CardMedia)(() => ({
  width: "100%",
  height: "171px",
  objectFit: "cover",
  borderRadius: "8px",
  backgroundColor: "#f5f5f5",
  borderTopLeftRadius: "8px",
  borderTopRightRadius: "8px",
}));

const Cards = styled(MuiCard)(() => ({
  width: "270px",
  height: "311px",
  flexShrink: 0,
  borderRadius: "10px",
  boxSizing: "border-box",
  position: "relative",
  overflow: "hidden",
  transition: "transform 0.3s",
  borderTopLeftRadius: "8px",
  borderTopRightRadius: "8px",
  "&:hover": {
    transform: "scale(1.015)",
  },
}));

const StyledDescription = styled(Typography)(() => ({
  overflow: "hidden",
  textOverflow: "ellipsis",
  display: "-webkit-box",
  WebkitLineClamp: 3,
  WebkitBoxOrient: "vertical",
  wordBreak: "break-word",
}));

const Wrapper = styled("div")({
  display: "flex",
  justifyContent: "end",
  marginBottom: "10px",
});
