from setuptools import find_packages, setup


setup(
    name="itms-system",
    version="0.1.0",
    description="Integrated Transportation Monitoring and Safety system",
    package_dir={"": "src"},
    packages=find_packages("src"),
    python_requires=">=3.10",
)
