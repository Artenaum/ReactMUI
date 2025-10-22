import {useEffect, useState} from "react"

import {Button, Card, CardActions, CardContent, CardMedia, Grid, Typography} from "@mui/material"

const GoodsItem = (props) => {
	const {name, price, setOrder} = props

	const [randomColor, setRandomColor] = useState('')
	const [invertedColor, setInvertedColor] = useState('')

	const getRandomColor = () => {
		let values = '0123456789ABCDEF'
		let color = ''
		for (let i = 0; i < 6; i++) {
			color += values[Math.floor(Math.random() * 16)]
		}
		return color
	}

	const getInvertedColor = (hex) => {
		let r = (255 - parseInt(hex.slice(0, 2), 16)).toString(16)
		let g = (255 - parseInt(hex.slice(2, 4), 16)).toString(16)
		let b = (255 - parseInt(hex.slice(4, 6), 16)).toString(16)
		return r + g + b
	}

	useEffect(() => {
		setRandomColor(getRandomColor())
		setInvertedColor(getInvertedColor(randomColor))
	}, [])

	return (
		<Grid size={{xs: 6, md: 4}}>
			<Card sx={{height: '100%'}}>
				<CardMedia
					image={`https://dummyimage.com/300x150/${randomColor}/${invertedColor}.png?text=${name.slice(0, 5)}`}
					alt={name}
					title={name}
					sx={{height: 150}}
				/>
				<CardContent>
					<Typography
						variant="h6"
						component="h3"
					>
						{name}
					</Typography>
					<Typography variant="body1">Цена: {price} руб.</Typography>
				</CardContent>
				<CardActions>
					<Button
						variant="text"
						onClick={() => setOrder({
							id: props.id,
							name: props.name,
							price: props.price,
						})}
					>
						Купить
					</Button>
				</CardActions>
			</Card>
		</Grid>
	)
}

export default GoodsItem
