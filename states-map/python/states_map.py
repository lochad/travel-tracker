import geopandas as gpd

gdf = gpd.read_file("/Users/londonwalker/Documents/travel-tracker/states-map/States_shp")
csv_states = gpd.read_file("/Users/londonwalker/Documents/travel-tracker/states-map/python/States_visited.csv")
gdf = gdf.drop(columns=['STATE_FIPS', 'POP_SQMI', 'SQMI', 'STATE_ABBR', 'POPULATION'])
gdf = gdf.merge(csv_states, on='STATE_NAME')

geojson_string = gdf.to_json()
output_path = "/Users/londonwalker/Documents/travel-tracker/states-map/public/ranking.json" 
try:
    with open(output_path, 'w') as f:
        f.write(geojson_string)
    print(f"Successfully created {output_path}")
except Exception as e:
    print(f"File writing failed: {e}")